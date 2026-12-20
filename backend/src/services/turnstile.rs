use crate::state::AppError;
use reqwest::Client;
use serde::Deserialize;
use tracing::warn;

#[derive(Deserialize)]
struct TurnstileResponse {
    success: bool,
    #[serde(rename = "error-codes", default)]
    error_codes: Vec<String>,
}

pub async fn verify_turnstile(token: &str, secret: &str, client: &Client) -> Result<bool, AppError> {
    if secret.trim().is_empty() || token.trim().is_empty() {
        warn!("Turnstile rejected: empty secret or token");
        return Ok(false);
    }

    let mut params = std::collections::HashMap::new();
    params.insert("secret", secret);
    params.insert("response", token);

    let res = client
        .post("https://challenges.cloudflare.com/turnstile/v0/siteverify")
        .form(&params)
        .send()
        .await?;

    if res.status().is_success() {
        let ts_res: TurnstileResponse = res.json().await.map_err(|err| {
            warn!("Failed to deserialize Turnstile response: {}", err);
            AppError::InternalServerError
        })?;
        if !ts_res.success {
            warn!(?ts_res.error_codes, "Turnstile verification failed");
        }
        Ok(ts_res.success)
    } else {
        warn!("Turnstile endpoint returned HTTP {}", res.status());
        Ok(false)
    }
}
