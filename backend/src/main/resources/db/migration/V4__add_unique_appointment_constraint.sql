ALTER TABLE appointments
ADD CONSTRAINT uq_appointment_slot
UNIQUE (consultation_type_id, appointment_start);