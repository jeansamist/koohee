use app::models::User;
use app::services::user_service;
use laravel::hash;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn it_refuses_an_email_already_in_use(app: Application) -> laravel::Result<()> {
    create!(User::factory() { email: "amina@example.com" }).await?;

    let result = user_service::create("Amina", " Amina@Example.com ", &"a long enough phrase".into()).await;

    assert!(result.is_err());
    app.assert_database_count("users", 1).await;

    Ok(())
}

#[laravel::test]
async fn it_finds_users_by_email_whatever_the_casing(_app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { email: "amina@example.com" }).await?;

    let found = user_service::find_by_email(" Amina@Example.com").await?;

    assert_eq!(found.map(|found| found.id), Some(user.id));
    assert!(user_service::email_exists("AMINA@example.com").await?);
    assert!(!user_service::email_exists("nobody@example.com").await?);

    Ok(())
}

#[laravel::test]
async fn it_updates_the_profile_and_password(_app: Application) -> laravel::Result<()> {
    let mut user = User::factory().create().await?;

    user_service::update_profile(&mut user, " Amina Bello ", "Amina@Example.com").await?;
    user_service::update_password(&mut user, &"a brand new phrase".into()).await?;

    let stored = user_service::find_by_email("amina@example.com")
        .await?
        .expect("the user");
    assert_eq!(stored.name, "Amina Bello");
    assert!(hash::check("a brand new phrase", &stored.password).await);

    Ok(())
}

#[laravel::test]
async fn it_marks_emails_verified(_app: Application) -> laravel::Result<()> {
    let mut user = User::factory().unverified().create().await?;

    user_service::mark_email_verified(&mut user).await?;

    assert!(user.email_verified_at.is_some());

    Ok(())
}
