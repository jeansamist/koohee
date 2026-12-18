use crate::models::User;
use laravel::container::singleton;
use laravel::hash::Password;
use laravel::model::{Column, ComparableTo, create, update};
// use laravel::pagination::Paginator;
use laravel::validation::{Sometimes, invalid};

#[laravel::input(fills = User)]
pub struct CreateUserData {
    pub first_name: String,
    pub last_name: String,
    pub email: String,
    pub password: Password,
}
#[laravel::input(fills = User)]
pub struct UpdateUserProfileData {
    pub first_name: Sometimes<String>,
    pub last_name: Sometimes<String>,
}
pub struct UserService {}

impl UserService {
    pub async fn create_user(&self, data: &CreateUserData) -> laravel::Result<User> {
        let email = self.normalize_email(&data.email);

        if self.user_email_exists(&email).await? {
            invalid!(email => "This address is already linked to a Koohee account. Want to return to it instead?");
        }
        create!(User { ..data }).await
    }

    pub async fn find_user_by_email(&self, email: &str) -> laravel::Result<Option<User>> {
        self.find_by(User::email, self.normalize_email(email)).await
    }

    pub async fn user_email_exists(&self, email: &str) -> laravel::Result<bool> {
        self.exists_by(User::email, self.normalize_email(email)).await
    }

    pub async fn update_user_profile(&self, user: &mut User, data: &UpdateUserProfileData) -> laravel::Result<()> {
        update!(user { ..data }).await
    }

    pub async fn update_password(&self, user: &mut User, password: &Password) -> laravel::Result<()> {
        let password = password.clone();

        update!(user { password }).await
    }

    pub async fn mark_email_verified(&self, user: &mut User) -> laravel::Result<()> {
        update!(user {
            email_verified: true,
            email_verified_at: laravel::now()
        })
        .await
    }

    // async fn delete_user(&self, user: User) -> laravel::Result<()> {
    //     user.delete().await
    // }

    /// Emails are stored lowercased, so lookups must match that.
    fn normalize_email(&self, email: &str) -> String {
        email.trim().to_lowercase()
    }

    // async fn find(&self, id: u64) -> laravel::Result<Option<User>> {
    //     User::find(id).await
    // }

    /// Like `find`, but a missing user becomes a 404 response.
    // async fn find_or_fail(&self, id: u64) -> laravel::Result<User> {
    //     User::find_or_fail(id).await
    // }

    /// The first user whose `column` equals `value`, e.g. `find_by(User::email, "amina@example.com")`.
    async fn find_by<T: Send + Sync + 'static>(
        &self,
        column: Column<User, T>,
        value: impl ComparableTo<T>,
    ) -> laravel::Result<Option<User>> {
        User::first_where(column.eq(value)).await
    }

    /// Every user whose `column` equals `value`.
    // async fn get_by<T: Send + Sync + 'static>(
    //     &self,
    //     column: Column<User, T>,
    //     value: impl ComparableTo<T>,
    // ) -> laravel::Result<Vec<User>> {
    //     User::query().filter(column.eq(value)).get().await
    // }

    async fn exists_by<T: Send + Sync + 'static>(
        &self,
        column: Column<User, T>,
        value: impl ComparableTo<T>,
    ) -> laravel::Result<bool> {
        User::query().filter(column.eq(value)).exists().await
    }

    // async fn all(&self) -> laravel::Result<Vec<User>> {
    //     User::query().order_by(User::first_name).get().await
    // }

    // async fn paginate(&self, per_page: u64) -> laravel::Result<Paginator<User>> {
    //     User::query().order_by(User::created_at.desc()).paginate(per_page).await
    // }

    // async fn count(&self) -> laravel::Result<u64> {
    //     User::query().count().await
    // }
}

#[singleton]
async fn user_service() -> laravel::Result<UserService> {
    Ok(UserService {})
}
