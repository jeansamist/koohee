pub mod transports;
use laravel::mail::Mailable;

#[derive(Mailable)]
#[mail(subject = "Koohee - One time password", view = "mail.otp_verification")]
pub struct OtpVerificationMail {
    pub code: u64,
}
impl OtpVerificationMail {
    pub fn new(code: u64) -> laravel::Result<Self> {
        Ok(Self { code })
    }
}
