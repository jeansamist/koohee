use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    inertia::render("Auth/SignUp", props! { laravelVersion => laravel::VERSION })
}
