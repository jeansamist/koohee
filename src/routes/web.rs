use laravel::prelude::*;

use crate::http::handlers::authentication;
use crate::http::handlers::welcome;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);
    route.prefix("/auth").group(|route| {
        route.get("sign-up", authentication::show);
    });

    route.fallback(async || laravel::abort(404));
}
