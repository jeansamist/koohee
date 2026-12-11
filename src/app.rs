use laravel::foundation::ApplicationBuilder;
use laravel::{Application, inertia, model};
use lettre::transport::smtp::authentication::Credentials;
use lettre::{AsyncSmtpTransport, Tokio1Executor};

use crate::http::middleware::{HandleInertiaRequests, example_middleware};
use crate::models::User;
use crate::routes;

laravel::db::migrations!(fn migrations = "database/migrations");

pub struct SmtpConfig {
    pub host: String,
    pub port: u16,
    pub username: Option<String>,
    pub password: Option<String>,
    pub encryption: String,
}

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_config(|config, env| {
            config.set(SmtpConfig {
                host: env.get("SMTP_HOST").unwrap_or(String::from("127.0.0.1")),
                port: env.get("SMTP_PORT").unwrap_or(1025),
                username: env.get("SMTP_USERNAME"),
                password: env.get("SMTP_PASSWORD"),
                encryption: env.get("SMTP_ENCRYPTION").unwrap_or(String::from("none")),
            });
            config
                .mail
                .add_mailer("smtp", laravel::config::mail::MailerConfig::custom("smtp"));
        })
        .with_services(|app| {
            app.mail().extend("smtp", async |app, _mailer| {
                let config = app.config().section::<SmtpConfig>();
                let client = match config.encryption.as_str() {
                    "none" => AsyncSmtpTransport::<Tokio1Executor>::builder_dangerous(&config.host).port(config.port),

                    "starttls" => AsyncSmtpTransport::<Tokio1Executor>::starttls_relay(&config.host)?.port(config.port),

                    "tls" => AsyncSmtpTransport::<Tokio1Executor>::relay(&config.host)?.port(config.port),

                    _ => panic!("Unsupported SMTP encryption"),
                };
                let client = client
                    .credentials(Credentials::new(
                        config.username.as_deref().unwrap_or("").to_string(),
                        config.password.as_deref().unwrap_or("").to_string(),
                    ))
                    .build();
                Ok(crate::mail::transports::smtp::SmtpTransport { client })
            });
        })
        .with_migrations(migrations())
        .with_schema(laravel::db::schema!("database/schema"))
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        .with_routing(|routing, _| {
            routing
                .web(routes::web::routes)
                .api(routes::api::routes)
                .channels(routes::channels::routes)
                .health("/up");
        })
        .with_middleware(|middleware, _| {
            middleware.web(|web| {
                web.append(inertia::middleware(HandleInertiaRequests))
                    .append(example_middleware);
            });
        })
}

pub fn create() -> Application {
    configure().create()
}
