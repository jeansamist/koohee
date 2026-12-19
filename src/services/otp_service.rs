use crate::models::Otp;
use laravel::{container::singleton, model::create};
pub struct OtpService {}

impl OtpService {
    pub async fn create_otp(&self, user_id: u64) -> laravel::Result<Otp> {
        let code = self.generate_code()?;
        create!(Otp {
            code,
            user_id,
            expire_at: laravel::now()
        })
        .await
    }
    fn generate_code(&self) -> laravel::Result<u64> {
        // TODO: Search for a func to generate 6 digit code
        Ok(654321)
    }
}

#[singleton]
async fn otp_service() -> laravel::Result<OtpService> {
    Ok(OtpService {})
}
