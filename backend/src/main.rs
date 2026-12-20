pub mod handlers;
pub mod models;
pub mod services;
pub mod state;

use axum::{
    extract::DefaultBodyLimit,
    http::{header, HeaderValue, Method},
    routing::{get, post},
    Router,
};
use reqwest::Client;
use std::env;
use std::sync::Arc;
use std::time::Duration;
use tower_http::cors::CorsLayer;
use tower_http::trace::TraceLayer;
use tracing::info;
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

use crate::handlers::forms::{send_arrepentimiento, send_sow};
use crate::state::AppState;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    dotenvy::dotenv().ok();

    tracing_subscriber::registry()
        .with(tracing_subscriber::EnvFilter::new(
            std::env::var("RUST_LOG")
                .unwrap_or_else(|_| "info,backend=info,tower_http=info".into()),
        ))
        .with(tracing_subscriber::fmt::layer())
        .init();

    let resend_api_key = env::var("RESEND_API_KEY").unwrap_or_else(|_| {
        tracing::warn!("RESEND_API_KEY is not set; email delivery will be disabled");
        String::new()
    });
    let resend_from_email =
        env::var("RESEND_FROM_EMAIL").unwrap_or_else(|_| "founder@glastor.es".to_string());
    let turnstile_secret_key = env::var("TURNSTILE_SECRET_KEY").unwrap_or_else(|_| {
        tracing::warn!("TURNSTILE_SECRET_KEY is not set; Turnstile verification will reject requests");
        String::new()
    });

    let http_client = Client::builder()
        .timeout(Duration::from_secs(10))
        .connect_timeout(Duration::from_secs(5))
        .build()?;

    let state = Arc::new(AppState {
        http_client,
        resend_api_key,
        resend_from_email,
        turnstile_secret_key,
    });

    let default_frontend = if cfg!(debug_assertions) {
        "http://localhost:3000"
    } else {
        "https://glastor.es"
    };
    let frontend_url = env::var("FRONTEND_URL").unwrap_or_else(|_| default_frontend.to_string());

    let parsed_frontend = frontend_url
        .parse::<HeaderValue>()
        .map_err(|err| format!("Invalid FRONTEND_URL header value '{frontend_url}': {err}"))?;
    let mut allowed_origins = vec![parsed_frontend];
    if cfg!(debug_assertions) {
        if let Ok(local_next) = "http://localhost:3000".parse::<HeaderValue>() {
            allowed_origins.push(local_next);
        }
        if let Ok(local_vite) = "http://localhost:5173".parse::<HeaderValue>() {
            allowed_origins.push(local_vite);
        }
    }

    let cors = CorsLayer::new()
        .allow_origin(allowed_origins)
        .allow_methods([Method::POST, Method::GET, Method::OPTIONS])
        .allow_headers([header::CONTENT_TYPE]);

    let governor_conf = Arc::new(
        tower_governor::governor::GovernorConfigBuilder::default()
            .key_extractor(tower_governor::key_extractor::SmartIpKeyExtractor)
            .per_second(2)
            .burst_size(10)
            .finish()
            .ok_or("Failed to build tower_governor rate-limit configuration")?,
    );

    let app = Router::new()
        .route(
            "/api/health",
            get(|| async {
                axum::Json(serde_json::json!({ "status": "ok", "service": "glastor-backend" }))
            }),
        )
        .route(
            "/api/sow/send",
            post(send_sow).layer(DefaultBodyLimit::max(5 * 1024 * 1024)),
        )
        .route("/api/arrepentimiento/send", post(send_arrepentimiento))
        .layer(tower_governor::GovernorLayer::new(governor_conf))
        .layer(TraceLayer::new_for_http())
        .layer(cors)
        .layer(DefaultBodyLimit::max(64 * 1024))
        .with_state(state);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3001").await?;
    info!("Backend server running on http://localhost:3001");

    axum::serve(
        listener,
        app.into_make_service_with_connect_info::<std::net::SocketAddr>(),
    )
    .with_graceful_shutdown(shutdown_signal())
    .await?;

    info!("Backend shutdown complete.");
    Ok(())
}

async fn shutdown_signal() {
    let ctrl_c = async {
        let _ = tokio::signal::ctrl_c().await;
    };

    #[cfg(unix)]
    let terminate = async {
        if let Ok(mut signal) =
            tokio::signal::unix::signal(tokio::signal::unix::SignalKind::terminate())
        {
            signal.recv().await;
        }
    };

    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();

    tokio::select! {
        _ = ctrl_c => { info!("Received Ctrl+C, starting graceful shutdown"); },
        _ = terminate => { info!("Received SIGTERM, starting graceful shutdown"); },
    }
}
