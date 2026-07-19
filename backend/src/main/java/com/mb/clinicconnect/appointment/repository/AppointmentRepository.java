package com.mb.clinicconnect.appointment.repository;

import com.mb.clinicconnect.appointment.dto.AppointmentDashboardResponse;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.entity.Appointment;
import com.mb.clinicconnect.entity.AppointmentStatus;
import com.mb.clinicconnect.entity.DoctorClinic;
import com.mb.clinicconnect.patient.entity.Patient;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByPatientOrderByAppointmentStartDesc(Patient patient);

    Optional<Appointment> findByIdAndPatient(Long id, Patient patient);

    Optional<Appointment> findByIdAndDoctorClinic_Doctor(Long id, Doctor doctor);

    List<Appointment> findAllByConsultationTypeAndStatusAndAppointmentStartBetweenOrderByAppointmentStartAsc(
            ConsultationType consultationType,
            AppointmentStatus status,
            LocalDateTime startDateTime,
            LocalDateTime endDateTime
    );

    List<Appointment> findAllByDoctorClinic_DoctorAndAppointmentStartBetweenOrderByAppointmentStartAsc(
            Doctor doctor,
            LocalDateTime startDateTime,
            LocalDateTime endDateTime
    );

    boolean existsByDoctorClinicAndAppointmentStartAndStatus(
            DoctorClinic doctorClinic,
            LocalDateTime appointmentStart,
            AppointmentStatus status
    );

    boolean existsByConsultationTypeAndAppointmentStartAndStatus(
            ConsultationType consultationType,
            LocalDateTime appointmentStart,
            AppointmentStatus status
    );
}

