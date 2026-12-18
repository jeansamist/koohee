use laravel::auth::{Authenticatable, RememberToken};
use laravel::hash::PasswordHash;
use laravel::model::{HasMany, model};
use laravel::time::Timestamp;

use crate::models::Otp;

#[model]
#[derive(Authenticatable)]
pub struct User {
    pub id: u64,
    pub first_name: String,
    pub last_name: String,
    pub email: String,
    #[default]
    pub email_verified: bool,
    pub email_verified_at: Option<Timestamp>,
    #[serde(skip)]
    pub password: PasswordHash,
    #[serde(skip)]
    pub remember_token: Option<RememberToken>,

    #[has_many]
    pub otps: HasMany<Otp>,

    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
