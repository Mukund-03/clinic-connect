-- =====================================================
-- ADD FEE TO CONSULTATION TYPES
-- =====================================================

ALTER TABLE consultation_types
    ADD COLUMN fee NUMERIC(10,2)
        NOT NULL
        DEFAULT 0.00
        CHECK (fee >= 0);