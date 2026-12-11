pub mod transports;
use laravel::mail::Mailable;
// use laravel::prelude::*;

#[derive(Mailable)]
#[mail(subject = "Koohee - One time password", view = "mail.otp")]
pub struct OtpVerification {
    pub otp: u32,
}
impl OtpVerification {
    pub fn new(otp: u32) -> laravel::Result<Self> {
        Ok(Self { otp })
    }
}
pub fn hello() {
    println!("Hello!")
}
