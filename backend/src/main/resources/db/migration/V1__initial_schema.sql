-- =====================================================
-- ENUMS
-- =====================================================

CREATE TYPE user_role AS ENUM (
    'PATIENT',
    'DOCTOR'
);

CREATE TYPE gender AS ENUM (
    'MALE',
    'FEMALE',
    'OTHER'
);

CREATE TYPE appointment_status AS ENUM (
    'BOOKED',
    'CANCELLED',
    'COMPLETED',
    'NO_SHOW'
);

CREATE TYPE availability_type AS ENUM (
    'AVAILABLE',
    'UNAVAILABLE'
);

-- =====================================================
-- USERS
-- =====================================================

CREATE TABLE users (
                       id BIGSERIAL PRIMARY KEY,

                       email VARCHAR(255) NOT NULL UNIQUE,
                       password VARCHAR(100) NOT NULL,

                       first_name VARCHAR(100),
                       last_name VARCHAR(100),
                       phone VARCHAR(20) UNIQUE,

                       role user_role NOT NULL,

                       profile_picture_url VARCHAR(512),

                       created_at TIMESTAMP NOT NULL,
                       updated_at TIMESTAMP NOT NULL
);

-- =====================================================
-- PATIENTS
-- =====================================================

CREATE TABLE patients (
                          id BIGSERIAL PRIMARY KEY,

                          user_id BIGINT NOT NULL UNIQUE,

                          date_of_birth DATE,
                          gender gender,

                          CONSTRAINT fk_patients_user
                              FOREIGN KEY (user_id)
                                  REFERENCES users(id)
                                  ON DELETE CASCADE
);

-- =====================================================
-- DOCTORS
-- =====================================================

CREATE TABLE doctors (
                         id BIGSERIAL PRIMARY KEY,

                         user_id BIGINT NOT NULL UNIQUE,

                         registration_number VARCHAR(100) UNIQUE,

                         experience_years SMALLINT DEFAULT 0
                             CHECK (experience_years >= 0),

                         bio TEXT,

                         CONSTRAINT fk_doctors_user
                             FOREIGN KEY (user_id)
                                 REFERENCES users(id)
                                 ON DELETE CASCADE
);

-- =====================================================
-- QUALIFICATIONS
-- =====================================================

CREATE TABLE qualifications (
                                id BIGSERIAL PRIMARY KEY,

                                doctor_id BIGINT NOT NULL,

                                degree_name VARCHAR(150) NOT NULL,
                                institution VARCHAR(150) NOT NULL,
                                year_of_completion SMALLINT
                                    CHECK (year_of_completion >= 1900),

                                CONSTRAINT fk_qualifications_doctor
                                    FOREIGN KEY (doctor_id)
                                        REFERENCES doctors(id)
                                        ON DELETE CASCADE
);

-- =====================================================
-- SPECIALIZATIONS
-- =====================================================

CREATE TABLE specializations (
                                 id BIGSERIAL PRIMARY KEY,

                                 name VARCHAR(100) NOT NULL UNIQUE
);

-- =====================================================
-- DOCTOR SPECIALIZATIONS
-- =====================================================

CREATE TABLE doctor_specializations (

                                        doctor_id BIGINT NOT NULL,
                                        specialization_id BIGINT NOT NULL,

                                        PRIMARY KEY (doctor_id, specialization_id),

                                        CONSTRAINT fk_ds_doctor
                                            FOREIGN KEY (doctor_id)
                                                REFERENCES doctors(id)
                                                ON DELETE CASCADE,

                                        CONSTRAINT fk_ds_specialization
                                            FOREIGN KEY (specialization_id)
                                                REFERENCES specializations(id)
                                                ON DELETE CASCADE
);

-- =====================================================
-- CLINICS
-- =====================================================

CREATE TABLE clinics (
                         id BIGSERIAL PRIMARY KEY,

                         name VARCHAR(150) NOT NULL,

                         address_line_1 VARCHAR(255) NOT NULL,
                         address_line_2 VARCHAR(255),

                         city VARCHAR(100) NOT NULL,
                         state VARCHAR(100) NOT NULL,
                         pincode VARCHAR(10) NOT NULL,

                         latitude DECIMAL(9,6)
                            CHECK (latitude BETWEEN -90 AND 90),

                         longitude DECIMAL(9,6)
                             CHECK (longitude BETWEEN -180 AND 180),

                         phone VARCHAR(20) UNIQUE,

                         description TEXT,

                         created_at TIMESTAMP NOT NULL,
                         updated_at TIMESTAMP NOT NULL
);

-- =====================================================
-- CLINIC IMAGES
-- =====================================================

CREATE TABLE clinic_images (
                               id BIGSERIAL PRIMARY KEY,

                               clinic_id BIGINT NOT NULL,

                               image_url VARCHAR(512) NOT NULL,

                               display_order SMALLINT,

                               CONSTRAINT fk_clinic_images_clinic
                                   FOREIGN KEY (clinic_id)
                                       REFERENCES clinics(id)
                                       ON DELETE CASCADE
);

-- =====================================================
-- DOCTOR CLINICS
-- =====================================================

CREATE TABLE doctor_clinics (
                                id BIGSERIAL PRIMARY KEY,

                                doctor_id BIGINT NOT NULL,
                                clinic_id BIGINT NOT NULL,

                                CONSTRAINT fk_doctor_clinics_doctor
                                    FOREIGN KEY (doctor_id)
                                        REFERENCES doctors(id)
                                        ON DELETE CASCADE,

                                CONSTRAINT fk_doctor_clinics_clinic
                                    FOREIGN KEY (clinic_id)
                                        REFERENCES clinics(id)
                                        ON DELETE CASCADE,

                                CONSTRAINT uq_doctor_clinic
                                    UNIQUE (doctor_id, clinic_id)
);

-- =====================================================
-- CONSULTATION TYPES
-- =====================================================

CREATE TABLE consultation_types (
                                    id BIGSERIAL PRIMARY KEY,

                                    doctor_clinic_id BIGINT NOT NULL,

                                    name VARCHAR(100) NOT NULL,

                                    slot_duration_minutes SMALLINT NOT NULL
                                        CHECK (slot_duration_minutes > 0),

                                    description TEXT,

                                    created_at TIMESTAMP NOT NULL,
                                    updated_at TIMESTAMP NOT NULL,

                                    CONSTRAINT fk_consultation_types_doctor_clinic
                                        FOREIGN KEY (doctor_clinic_id)
                                            REFERENCES doctor_clinics(id)
                                            ON DELETE CASCADE,

                                    CONSTRAINT uq_consultation_type
                                        UNIQUE (doctor_clinic_id, name)
);

-- =====================================================
-- AVAILABILITY RULES
-- =====================================================

CREATE TABLE availability_rules (
                                    id BIGSERIAL PRIMARY KEY,

                                    doctor_clinic_id BIGINT NOT NULL,

                                    consultation_type_id BIGINT NOT NULL,

                                    day_of_week SMALLINT NOT NULL
                                        CHECK (day_of_week BETWEEN 1 AND 7),

                                    start_time TIME NOT NULL,
                                    end_time TIME NOT NULL,

                                    CONSTRAINT chk_availability_rule_time
                                        CHECK (start_time < end_time),

                                    CONSTRAINT fk_availability_rules_doctor_clinic
                                        FOREIGN KEY (doctor_clinic_id)
                                            REFERENCES doctor_clinics(id)
                                            ON DELETE CASCADE,

                                    CONSTRAINT fk_availability_rules_consultation_type
                                        FOREIGN KEY (consultation_type_id)
                                            REFERENCES consultation_types(id)
                                            ON DELETE CASCADE
);

-- =====================================================
-- AVAILABILITY EXCEPTIONS
-- =====================================================

CREATE TABLE availability_exceptions (
                                         id BIGSERIAL PRIMARY KEY,

                                         doctor_clinic_id BIGINT NOT NULL,

                                         consultation_type_id BIGINT,

                                         start_datetime TIMESTAMP NOT NULL,
                                         end_datetime TIMESTAMP NOT NULL,

                                         type availability_type NOT NULL,

                                         reason TEXT,

                                         CONSTRAINT chk_availability_exception_time
                                             CHECK (start_datetime < end_datetime),

                                         CONSTRAINT fk_availability_exceptions_doctor_clinic
                                             FOREIGN KEY (doctor_clinic_id)
                                                 REFERENCES doctor_clinics(id)
                                                 ON DELETE CASCADE,

                                         CONSTRAINT fk_availability_exceptions_consultation_type
                                             FOREIGN KEY (consultation_type_id)
                                                 REFERENCES consultation_types(id)
                                                 ON DELETE CASCADE
);

-- =====================================================
-- APPOINTMENTS
-- =====================================================

CREATE TABLE appointments (
                              id BIGSERIAL PRIMARY KEY,

                              patient_id BIGINT NOT NULL,

                              doctor_clinic_id BIGINT NOT NULL,

                              consultation_type_id BIGINT NOT NULL,

                              appointment_start TIMESTAMP NOT NULL,
                              appointment_end TIMESTAMP NOT NULL,

                              status appointment_status NOT NULL,

                              reason_for_visit TEXT,
                              doctor_notes TEXT,

                              created_at TIMESTAMP NOT NULL,
                              updated_at TIMESTAMP NOT NULL,

                              CONSTRAINT chk_appointment_time
                                  CHECK (appointment_start < appointment_end),

                              CONSTRAINT uq_doctor_slot
                                  UNIQUE (doctor_clinic_id, appointment_start),

                              CONSTRAINT fk_appointments_patient
                                  FOREIGN KEY (patient_id)
                                      REFERENCES patients(id)
                                      ON DELETE RESTRICT,

                              CONSTRAINT fk_appointments_doctor_clinic
                                  FOREIGN KEY (doctor_clinic_id)
                                      REFERENCES doctor_clinics(id)
                                      ON DELETE RESTRICT,

                              CONSTRAINT fk_appointments_consultation_type
                                  FOREIGN KEY (consultation_type_id)
                                      REFERENCES consultation_types(id)
                                      ON DELETE RESTRICT
);