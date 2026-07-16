ALTER TABLE appointments
DROP CONSTRAINT uq_doctor_slot;

CREATE UNIQUE INDEX uq_booked_slot
    ON appointments (doctor_clinic_id, appointment_start)
    WHERE status = 'BOOKED';