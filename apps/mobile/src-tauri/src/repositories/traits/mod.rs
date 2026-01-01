// Repository trait definitions

pub trait UserRepository: Send + Sync {
    fn find_by_id(&self, id: &str) -> Result<Option<String>, String>;
    fn find_by_email(&self, email: &str) -> Result<Option<String>, String>;
}

