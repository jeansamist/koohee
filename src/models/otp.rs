use crate::models::User;
use laravel::model::{BelongsTo, model};
use laravel::time::Timestamp;
#[model(table = "otps")]
pub struct Otp {
    pub id: u64,
    pub code: u16,
    #[default]
    pub used: bool,
    pub used_at: Option<Timestamp>,
    pub expire_at: Timestamp,

    pub user_id: u64,
    #[belongs_to]
    pub user: BelongsTo<User>,

    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
