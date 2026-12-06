use axum::{http::StatusCode, Json};
use serde_json::json;
use sha2::{Digest, Sha256};

use crate::models::LoginPayload;
use crate::services::auth::create_admin_token;

fn constant_time_eq_secret(provided: &str, expected: &str) -> bool {
    let provided_hash = Sha256::digest(provided.as_bytes());
    let expected_hash = Sha256::digest(expected.as_bytes());
    let mut diff: u8 = 0;
    for (a, b) in provided_hash.iter().zip(expected_hash.iter()) {
        diff |= a ^ b;
    }
    diff == 0
}

pub async fn admin_login(
    Json(payload): Json<LoginPayload>,
) -> Result<Json<serde_json::Value>, (StatusCode, Json<serde_json::Value>)> {
    let expected_password = std::env::var("ADMIN_PASSWORD")
        .ok()
        .filter(|s| !s.trim().is_empty())
        .ok_or_else(|| {
            (
                StatusCode::SERVICE_UNAVAILABLE,
                Json(json!({"error": "Admin authentication is not configured"})),
            )
        })?;

    if constant_time_eq_secret(&payload.password, &expected_password) {
        let token = create_admin_token().map_err(|_| {
            (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(json!({"error": "Failed to create token"})),
            )
        })?;

        Ok(Json(json!({ "token": token })))
    } else {
        Err((
            StatusCode::UNAUTHORIZED,
            Json(json!({"error": "Invalid password"})),
        ))
    }
}
