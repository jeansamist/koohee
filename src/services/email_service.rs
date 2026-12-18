use laravel::container::singleton;

pub struct EmailService {}

impl EmailService {
    pub async fn send_otp_email(&self, user: &crate::models::User) -> laravel::Result<()> {
        laravel::mail::to(&user.email)
            .queue(crate::mail::OtpVerificationMail::new(123456)?)
            .await?;
        Ok(())
    }
}
#[singleton]
async fn email_service() -> laravel::Result<EmailService> {
    Ok(EmailService {})
}
