use app::models::User;
use app::repositories::user_repository;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn it_finds_users_by_any_column(_app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { name: "Amina Bello" }).await?;

    let found = user_repository::find_by(User::name, "Amina Bello").await?;

    assert_eq!(found.map(|found| found.id), Some(user.id));
    assert!(user_repository::exists_by(User::name, "Amina Bello").await?);
    assert!(!user_repository::exists_by(User::name, "Nobody").await?);
    assert_eq!(user_repository::get_by(User::name, "Amina Bello").await?.len(), 1);

    Ok(())
}

#[laravel::test]
async fn it_updates_several_columns_at_once(_app: Application) -> laravel::Result<()> {
    let mut user = User::factory().create().await?;

    user_repository::update(&mut user, |changes| {
        changes
            .set(User::name, "Amina Bello")
            .set(User::email, "amina@example.com")
    })
    .await?;

    let stored = user_repository::find_or_fail(user.id).await?;
    assert_eq!(stored.name, "Amina Bello");
    assert_eq!(stored.email, "amina@example.com");

    Ok(())
}

#[laravel::test]
async fn it_deletes_users(_app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let id = user.id;

    user_repository::delete(user).await?;

    assert!(user_repository::find(id).await?.is_none());

    Ok(())
}
