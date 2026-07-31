CREATE INDEX IF NOT EXISTS idx_users_doctor_full_name_trgm
    ON users
    USING gin ((lower(coalesce(first_name, '') || ' ' || coalesce(last_name, ''))) gin_trgm_ops);

CREATE INDEX IF NOT EXISTS idx_clinics_name_trgm
    ON clinics
    USING gin ((lower(name)) gin_trgm_ops);
