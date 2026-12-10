use laravel::hash::Password;
use laravel::model::{Column, ComparableTo, UpdateBuilder, create};
use laravel::pagination::Paginator;

use crate::models::User;

pub async fn find(id: u64) -> laravel::Result<Option<User>> {
    User::find(id).await
}

/// Like `find`, but a missing user becomes a 404 response.
pub async fn find_or_fail(id: u64) -> laravel::Result<User> {
    User::find_or_fail(id).await
}

/// The first user whose `column` equals `value`, e.g. `find_by(User::email, "amina@example.com")`.
pub async fn find_by<T: Send + Sync + 'static>(
    column: Column<User, T>,
    value: impl ComparableTo<T>,
) -> laravel::Result<Option<User>> {
    User::first_where(column.eq(value)).await
}

/// Every user whose `column` equals `value`.
pub async fn get_by<T: Send + Sync + 'static>(
    column: Column<User, T>,
    value: impl ComparableTo<T>,
) -> laravel::Result<Vec<User>> {
    User::query().filter(column.eq(value)).get().await
}

pub async fn exists_by<T: Send + Sync + 'static>(
    column: Column<User, T>,
    value: impl ComparableTo<T>,
) -> laravel::Result<bool> {
    User::query().filter(column.eq(value)).exists().await
}

pub async fn all() -> laravel::Result<Vec<User>> {
    User::query().order_by(User::name).get().await
}

/// Newest first; the page number comes from the request's `page` query parameter.
pub async fn paginate(per_page: u64) -> laravel::Result<Paginator<User>> {
    User::query().order_by(User::created_at.desc()).paginate(per_page).await
}

pub async fn count() -> laravel::Result<u64> {
    User::query().count().await
}

pub async fn create(name: &str, email: &str, password: &Password) -> laravel::Result<User> {
    create!(User { name, email, password }).await
}

/// Writes the columns `changes` sets, in one query: `update(&mut user, |u| u.set(User::name, "Amina"))`.
pub async fn update(
    user: &mut User,
    changes: impl for<'a> FnOnce(UpdateBuilder<'a, User>) -> UpdateBuilder<'a, User>,
) -> laravel::Result<()> {
    changes(UpdateBuilder::new(user)).await
}

pub async fn delete(user: User) -> laravel::Result<()> {
    user.delete().await
}
