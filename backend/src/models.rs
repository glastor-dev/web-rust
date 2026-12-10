use serde::Deserialize;

#[derive(Deserialize)]
pub struct SowRequest {
    pub email: String,
    pub name: String,
    pub company: String,
    pub pdf_base64: String,
    pub turnstile_token: String,
}

#[derive(Deserialize)]
pub struct RevocationRequest {
    #[serde(default)]
    pub request_type: String,
    #[serde(default)]
    pub first_name: String,
    #[serde(default)]
    pub last_name: String,
    #[serde(default)]
    pub id_number: String,
    #[serde(default)]
    pub phone: String,
    pub email: String,
    pub order_id: String,
    #[serde(default)]
    pub purchase_date: String,
    #[serde(default)]
    pub product_name: String,
    #[serde(default)]
    pub reason: String,
    pub declaration_accepted: bool,
    pub turnstile_token: String,
}
