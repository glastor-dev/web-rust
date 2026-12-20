use axum::{extract::State, http::StatusCode, response::IntoResponse, Json};
use serde_json::json;
use std::sync::Arc;
use tracing::info;

use crate::{
    models::{RevocationRequest, SowRequest},
    services::turnstile::verify_turnstile,
    state::{AppError, AppState},
};

fn response_is_success(res: &reqwest::Response) -> bool {
    res.status().is_success()
}

fn escape_html(input: &str) -> String {
    let mut escaped = String::with_capacity(input.len());
    for ch in input.chars() {
        match ch {
            '&' => escaped.push_str("&amp;"),
            '<' => escaped.push_str("&lt;"),
            '>' => escaped.push_str("&gt;"),
            '"' => escaped.push_str("&quot;"),
            '\'' => escaped.push_str("&#x27;"),
            _ => escaped.push(ch),
        }
    }
    escaped
}

fn sanitize_filename(input: &str) -> String {
    let clean: String = input
        .chars()
        .map(|c| if c.is_ascii_alphanumeric() || c == '-' || c == '_' { c } else { '_' })
        .take(64)
        .collect();
    if clean.is_empty() {
        "Glastor".to_string()
    } else {
        clean
    }
}

fn is_valid_email(email: &str) -> bool {
    let trimmed = email.trim();
    if trimmed.len() < 5 || trimmed.len() > 254 {
        return false;
    }
    if trimmed.chars().any(|c| c.is_whitespace() || c.is_control()) {
        return false;
    }
    let Some((local, domain)) = trimmed.split_once('@') else {
        return false;
    };
    if local.is_empty() || local.len() > 64 || domain.is_empty() || domain.contains('@') {
        return false;
    }
    domain.contains('.') && !domain.starts_with('.') && !domain.ends_with('.')
}

/// "%PDF-" (0x25 0x50 0x44 0x46 0x2D) always base64-encodes to prefix "JVBERi0".
fn is_valid_pdf_base64(b64: &str) -> bool {
    let clean = b64.trim();
    if clean.len() < 16 || clean.len() > 5_500_000 {
        return false;
    }
    clean.starts_with("JVBERi0")
        && clean
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'+' | b'/' | b'=' | b'\r' | b'\n'))
}

fn mask_email_for_log(email: &str) -> String {
    let clean: String = email
        .chars()
        .filter(|c| !c.is_control())
        .take(120)
        .collect();
    if let Some((local, domain)) = clean.split_once('@') {
        let prefix: String = local.chars().take(2).collect();
        format!("{}***@{}", prefix, domain)
    } else {
        "invalid-email".to_string()
    }
}

pub async fn send_sow(
    State(state): State<Arc<AppState>>,
    Json(payload): Json<SowRequest>,
) -> Result<impl IntoResponse, AppError> {
    info!(
        "Received SOW generation request for: {}",
        mask_email_for_log(&payload.email)
    );

    if !is_valid_email(&payload.email)
        || payload.name.trim().is_empty()
        || payload.name.len() > 120
        || payload.company.trim().is_empty()
        || payload.company.len() > 120
    {
        return Ok((
            StatusCode::BAD_REQUEST,
            Json(json!({ "status": "error", "message": "Invalid SOW request fields" })),
        )
            .into_response());
    }

    let is_human = verify_turnstile(
        &payload.turnstile_token,
        &state.turnstile_secret_key,
        &state.http_client,
    )
    .await?;
    if !is_human {
        return Ok((
            StatusCode::BAD_REQUEST,
            Json(json!({ "status": "error", "message": "Security verification failed" })),
        )
            .into_response());
    }

    let b64_clean = if let Some(idx) = payload.pdf_base64.find(";base64,") {
        payload.pdf_base64[idx + 8..].trim().to_string()
    } else {
        payload.pdf_base64.trim().to_string()
    };

    if !is_valid_pdf_base64(&b64_clean) {
        return Ok((
            StatusCode::BAD_REQUEST,
            Json(json!({ "status": "error", "message": "Invalid PDF attachment" })),
        )
            .into_response());
    }

    if state.resend_api_key.trim().is_empty() {
        return Err(AppError::InternalServerError);
    }

    let safe_name = escape_html(&payload.name);
    let safe_company = escape_html(&payload.company);
    let safe_filename = sanitize_filename(&payload.company);

    let email_payload = json!({
        "from": state.resend_from_email,
        "to": [payload.email],
        "subject": format!("GLASTOR® - SOW Técnico / Configuración B2B para {}", payload.company.replace(['\r', '\n'], " ")),
        "html": format!(
            "<h3>Hola {},</h3>\
            <p>Adjunto encontrarás el documento formal de <strong>Statement of Work (SOW)</strong> generado mediante nuestro Configurador Táctico para <strong>{}</strong>.</p>\
            <p>Revisa la propuesta técnica, el roadmap y el desglose de inversión. Cuando estés listo para escalar, respóndenos a este correo para coordinar una auditoría de 15 minutos.</p>\
            <p>Saludos,<br>El equipo de Glastor.</p>",
            safe_name, safe_company
        ),
        "attachments": [
            {
                "filename": format!("GLASTOR_SOW_{}.pdf", safe_filename),
                "content": b64_clean
            }
        ]
    });

    let res = state
        .http_client
        .post("https://api.resend.com/emails")
        .bearer_auth(&state.resend_api_key)
        .json(&email_payload)
        .send()
        .await?;

    if response_is_success(&res) {
        Ok((
            StatusCode::OK,
            Json(json!({ "status": "success", "message": "Email sent" })),
        )
            .into_response())
    } else {
        let err_text = res.text().await.unwrap_or_default();
        Err(AppError::ResendError(err_text))
    }
}

/// Converts Unix epoch days into (year, month, day) using Howard Hinnant's civil-from-days algorithm.
fn utc_yyyymmdd() -> String {
    let secs = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0);
    let z = (secs / 86_400) as i64 + 719_468;
    let era = if z >= 0 { z } else { z - 146_096 } / 146_097;
    let doe = (z - era * 146_097) as u64;
    let yoe = (doe - doe / 1_460 + doe / 36_524 - doe / 146_096) / 365;
    let y = yoe as i64 + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    let year = if m <= 2 { y + 1 } else { y };
    format!("{year:04}{m:02}{d:02}")
}

fn generate_tracking_code(request_type: &str) -> String {
    let prefix = if request_type.eq_ignore_ascii_case("baja") {
        "BAJA"
    } else {
        "REV"
    };
    let date_part = utc_yyyymmdd();
    let raw = uuid::Uuid::new_v4().simple().to_string();
    let short_id = raw[..6].to_ascii_uppercase();
    format!("{prefix}-{date_part}-{short_id}")
}

pub async fn send_arrepentimiento(
    State(state): State<Arc<AppState>>,
    Json(payload): Json<RevocationRequest>,
) -> Result<impl IntoResponse, AppError> {
    info!(
        "Received Arrepentimiento form from: {}",
        mask_email_for_log(&payload.email)
    );

    if !payload.declaration_accepted {
        return Ok((
            StatusCode::BAD_REQUEST,
            Json(json!({ "status": "error", "message": "Debe aceptar la declaración jurada" })),
        )
            .into_response());
    }

    if !is_valid_email(&payload.email)
        || payload.order_id.trim().is_empty()
        || payload.order_id.len() > 120
    {
        return Ok((
            StatusCode::BAD_REQUEST,
            Json(json!({ "status": "error", "message": "Datos de solicitud inválidos" })),
        )
            .into_response());
    }

    let is_human = verify_turnstile(
        &payload.turnstile_token,
        &state.turnstile_secret_key,
        &state.http_client,
    )
    .await?;
    if !is_human {
        return Ok((
            StatusCode::BAD_REQUEST,
            Json(json!({ "status": "error", "message": "Security verification failed" })),
        )
            .into_response());
    }

    if state.resend_api_key.trim().is_empty() {
        return Err(AppError::InternalServerError);
    }

    let is_baja = payload.request_type.eq_ignore_ascii_case("baja");
    let request_label = if is_baja {
        "Baja de Servicio (Art. 10 ter Ley 24.240 / Disp. 954/2025)"
    } else {
        "Revocación / Botón de Arrepentimiento (Art. 34 Ley 24.240 / Disp. 954/2025)"
    };
    let tracking_code = generate_tracking_code(&payload.request_type);

    let full_name = format!("{} {}", payload.first_name.trim(), payload.last_name.trim())
        .trim()
        .to_string();
    let greeting = if full_name.is_empty() {
        "Estimado/a cliente,".to_string()
    } else {
        format!("Estimado/a {},", escape_html(&full_name))
    };

    let mut details_html = format!(
        "<li><strong>Código de Identificación de Trámite:</strong> <code>{}</code></li>\
         <li><strong>Tipo de Gestión:</strong> {}</li>\
         <li><strong>Email de Contacto:</strong> {}</li>\
         <li><strong>ID de Contrato / Orden:</strong> {}</li>",
        escape_html(&tracking_code),
        request_label,
        escape_html(payload.email.trim()),
        escape_html(payload.order_id.trim()),
    );

    let optional_fields = [
        ("DNI / Documento", payload.id_number.trim()),
        ("Teléfono", payload.phone.trim()),
        ("Fecha de Contratación", payload.purchase_date.trim()),
        ("Producto / Servicio", payload.product_name.trim()),
        ("Observaciones", payload.reason.trim()),
    ];
    for (label, value) in optional_fields {
        if !value.is_empty() {
            details_html.push_str(&format!(
                "<li><strong>{}:</strong> {}</li>",
                label,
                escape_html(value)
            ));
        }
    }

    let clean_order_id = payload.order_id.replace(['\r', '\n'], " ");
    let email_payload = json!({
        "from": state.resend_from_email,
        "to": [payload.email, state.resend_from_email.clone()],
        "subject": format!(
            "Constancia {} [{}] - Orden #{}",
            if is_baja { "de Baja de Servicio" } else { "de Arrepentimiento" },
            tracking_code,
            clean_order_id
        ),
        "html": format!(
            "<h3>Constancia de Recepción — Ley 24.240 / Disp. 954/2025</h3>\
            <p>{}</p>\
            <p>Confirmamos la recepción de su solicitud. Su código oficial de identificación de trámite es <strong>{}</strong>:</p>\
            <ul>{}</ul>\
            <p>Nuestro equipo procesará su solicitud dentro de los plazos legales vigentes y se pondrá en contacto por este mismo medio. Para consultas adicionales puede escribir a founder@glastor.es o comunicarse al +54 9 11 3257-8591.</p>\
            <p>Atentamente,<br>GLASTOR® — Andrés Antonio Cardoso (CUIT 23-25316566-9)</p>",
            greeting,
            escape_html(&tracking_code),
            details_html
        )
    });

    let res = state
        .http_client
        .post("https://api.resend.com/emails")
        .bearer_auth(&state.resend_api_key)
        .json(&email_payload)
        .send()
        .await?;

    if response_is_success(&res) {
        Ok((
            StatusCode::OK,
            Json(json!({
                "status": "success",
                "tracking_code": tracking_code,
                "message": "Solicitud registrada correctamente"
            })),
        )
            .into_response())
    } else {
        let err_text = res.text().await.unwrap_or_default();
        Err(AppError::ResendError(err_text))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn generates_distinct_tracking_codes_with_expected_prefixes() {
        let rev = generate_tracking_code("arrepentimiento");
        let baja = generate_tracking_code("baja");
        assert!(rev.starts_with("REV-"));
        assert!(baja.starts_with("BAJA-"));
        assert_ne!(rev, generate_tracking_code("arrepentimiento"));
    }

    #[test]
    fn escapes_html_special_characters() {
        assert_eq!(
            escape_html("<script>\"'&</script>"),
            "&lt;script&gt;&quot;&#x27;&amp;&lt;/script&gt;"
        );
    }

    #[test]
    fn validates_email_and_pdf_base64() {
        assert!(is_valid_email("cto@enterprise.io"));
        assert!(!is_valid_email("not-an-email"));
        assert!(!is_valid_email("evil@example.com\r\nBcc: victim@test.com"));

        assert!(is_valid_pdf_base64("JVBERi0xLjQKMSAwIG9iago="));
        assert!(!is_valid_pdf_base64("PGh0bWw+PHNjcmlwdD4="));
        assert!(!is_valid_pdf_base64("short"));
    }
}
