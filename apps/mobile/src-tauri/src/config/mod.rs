// Rust configuration module

pub struct Config {
    pub app_name: String,
    pub supabase_url: String,
    pub supabase_anon_key: String,
}

impl Config {
    pub fn from_env() -> Self {
        Self {
            app_name: std::env::var("APP_NAME").unwrap_or_else(|_| "Habit Tracker".to_string()),
            supabase_url: std::env::var("SUPABASE_URL").expect("SUPABASE_URL is required"),
            supabase_anon_key: std::env::var("SUPABASE_ANON_KEY").expect("SUPABASE_ANON_KEY is required"),
        }
    }
}

