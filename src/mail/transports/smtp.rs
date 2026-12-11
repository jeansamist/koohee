use laravel::mail::{Email, SentMessage, Transport};

use lettre::{AsyncSmtpTransport, AsyncTransport, Message, Tokio1Executor};

pub struct SmtpTransport {
    pub client: AsyncSmtpTransport<Tokio1Executor>,
}

impl Transport for SmtpTransport {
    async fn send(&self, email: &Email) -> laravel::Result<SentMessage> {
        let to: Vec<String> = email.to().iter().map(ToString::to_string).collect();

        let mut builder = Message::builder()
            .from(email.from().to_string().parse()?)
            .subject(email.subject());

        for recipient in to {
            builder = builder.to(recipient.parse()?);
        }

        let message = builder.multipart(
            lettre::message::MultiPart::alternative()
                .singlepart(lettre::message::SinglePart::plain(
                    email.text().unwrap_or_default().to_string(),
                ))
                .singlepart(lettre::message::SinglePart::html(
                    email.html().unwrap_or_default().to_string(),
                )),
        )?;

        self.client.send(message).await?;

        Ok(SentMessage::default())
    }
}
