use app::models::User;
use laravel::model::create;
use laravel::testing::prelude::*;

const PASSWORD: &str = "a long enough phrase";

#[laravel::test]
async fn new_users_can_sign_up(app: Application) {
    app.post("/auth/sign-up")
        .form([
            ("name", "Amina Bello"),
            ("email", "Amina@Example.com"),
            ("password", PASSWORD),
            ("terms", "1"),
        ])
        .await
        .assert_redirect_to("/onboarding/languages")
        .assert_authenticated();

    app.assert_database_has("users", json!({ "name": "Amina Bello", "email": "amina@example.com" }))
        .await;
}

#[laravel::test]
async fn an_email_already_in_use_is_rejected(app: Application) -> laravel::Result<()> {
    create!(User::factory() { email: "amina@example.com" }).await?;

    app.post("/auth/sign-up")
        .form([
            ("name", "Amina Bello"),
            ("email", "amina@example.com"),
            ("password", PASSWORD),
            ("terms", "1"),
        ])
        .await
        .assert_invalid_messages(&[("email", "already linked to a Koohee account")])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn short_passwords_and_unaccepted_terms_are_rejected(app: Application) {
    app.post("/auth/sign-up")
        .form([
            ("name", "Amina Bello"),
            ("email", "amina@example.com"),
            ("password", "too short"),
            ("terms", "0"),
        ])
        .await
        .assert_invalid_messages(&[
            ("password", "12 characters minimum."),
            ("terms", "Please accept the terms to continue."),
        ])
        .assert_guest();

    app.assert_database_empty("users").await;
}
