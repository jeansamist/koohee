use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("otps", |table| {
            table.id();
            table.integer("code");
            table.boolean("used").default(false);
            table.timestamp("used_at").nullable();
            table.timestamp("expire_at");
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.timestamps();
            table.index(["user_id"]);
        })
        .await
}
