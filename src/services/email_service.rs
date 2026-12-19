use laravel::container::singleton;

use crate::models::{Otp, User};

pub struct EmailService {}

impl EmailService {
    pub async fn send_otp_email(&self, user: &User, otp: &Otp) -> laravel::Result<()> {
        laravel::mail::to(&user.email)
            .queue(crate::mail::OtpVerificationMail::new(otp.code)?)
            .await?;
        Ok(())
    }
}
#[singleton]
async fn email_service() -> laravel::Result<EmailService> {
    Ok(EmailService {})
}
