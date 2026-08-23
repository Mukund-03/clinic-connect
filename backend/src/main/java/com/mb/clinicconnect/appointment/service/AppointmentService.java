package com.mb.clinicconnect.appointment.service;

import com.mb.clinicconnect.appointment.dto.AppointmentDashboardResponse;
import com.mb.clinicconnect.appointment.dto.AppointmentDetailForDoctorResponse;
import com.mb.clinicconnect.appointment.dto.AppointmentResponse;
import com.mb.clinicconnect.appointment.dto.AppointmentSummaryResponse;
import com.mb.clinicconnect.appointment.dto.AvailableSlotResponse;
import com.mb.clinicconnect.appointment.dto.BookAppointmentRequest;
import com.mb.clinicconnect.appointment.dto.DoctorNotesResponse;
import com.mb.clinicconnect.appointment.dto.UpdateDoctorNotesRequest;
import com.mb.clinicconnect.appointment.repository.AppointmentRepository;
import com.mb.clinicconnect.clinic.entity.Clinic;
import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.entity.Appointment;
import com.mb.clinicconnect.entity.AppointmentStatus;
import com.mb.clinicconnect.entity.DoctorClinic;
import com.mb.clinicconnect.entity.Gender;
import com.mb.clinicconnect.patient.entity.Patient;
import com.mb.clinicconnect.user.entity.User;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final EntityFinder entityFinder;
    private final AppointmentRepository appointmentRepository;
    private final SlotGenerationService slotGenerationService;

    @Transactional
    public AppointmentResponse bookAppointment(
            String email,
            BookAppointmentRequest request
    ) {
        // Step 1: Authenticate patient
        User user = entityFinder.getUserByEmail(email);
        Patient patient = entityFinder.getPatientByUser(user);

        // Step 2: Load ConsultationType
        ConsultationType consultationType = entityFinder.getConsultationTypeById(request.consultationTypeId());

        // Step 3: Determine appointmentDate from appointmentStart
        LocalDate appointmentDate = request.appointmentStart().toLocalDate();

        // Step 4: Generate available slots
        List<AvailableSlotResponse> availableSlots = slotGenerationService.generateAvailableSlots(
                consultationType,
                appointmentDate
        );

        // Step 5: Verify requested appointmentStart matches a generated slot
        verifySlotExists(request.appointmentStart(), availableSlots);

        // Get DoctorClinic from ConsultationType
        DoctorClinic doctorClinic = consultationType.getDoctorClinic();

        // Step 6: Compute appointmentEnd
        LocalDateTime appointmentEnd = request.appointmentStart()
                .plusMinutes(consultationType.getSlotDurationMinutes());

        // Step 7: Create and save Appointment
        LocalDateTime now = LocalDateTime.now();
        Appointment appointment = Appointment.builder()
                .patient(patient)
                .doctorClinic(doctorClinic)
                .consultationType(consultationType)
                .appointmentStart(request.appointmentStart())
                .appointmentEnd(appointmentEnd)
                .status(AppointmentStatus.BOOKED)
                .reasonForVisit(request.reasonForVisit())
                .createdAt(now)
                .updatedAt(now)
                .build();

        try {
            Appointment savedAppointment = appointmentRepository.save(appointment);
            return toAppointmentResponse(savedAppointment);
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Selected appointment slot has already been booked"
            );
        }
    }

    @Transactional(readOnly = true)
    public List<AppointmentSummaryResponse> getPatientAppointments(String email) {
        User user = entityFinder.getUserByEmail(email);
        Patient patient = entityFinder.getPatientByUser(user);

        return appointmentRepository.findByPatientOrderByAppointmentStartDesc(patient)
                .stream()
                .map(this::toAppointmentSummaryResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<AppointmentDashboardResponse> getDoctorAppointments(String email, LocalDate date) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = date.plusDays(1).atStartOfDay(); // exclusive

        List<Appointment> appointments = appointmentRepository
                .findAllByDoctorClinic_DoctorAndAppointmentStartBetweenOrderByAppointmentStartAsc(
                        doctor, start, end
                );

        return appointments.stream()
                .map(appointment -> AppointmentDashboardResponse.builder()
                        .appointmentId(appointment.getId())
                        .appointmentStart(appointment.getAppointmentStart())
                        .appointmentEnd(appointment.getAppointmentEnd())
                        .patientName(appointment.getPatient().getUser().getFirstName()
                                + " " + appointment.getPatient().getUser().getLastName())
                        .consultationType(appointment.getConsultationType().getName())
                        .status(appointment.getStatus())
                        .build())
                .toList();
    }

    @Transactional(readOnly = true)
    public Object getAppointmentDetailsForActor(String email, Long appointmentId) {
        User user = entityFinder.getUserByEmail(email);

        // Try patient access first
        try {
            Patient patient = entityFinder.getPatientByUser(user);
            Optional<Appointment> ap = appointmentRepository.findByIdAndPatient(appointmentId, patient);
            if (ap.isPresent()) {
                return toAppointmentResponse(ap.get());
            }
        } catch (ResponseStatusException ignored) {
            // Not a patient, continue to doctor check
        }

        // Try doctor access
        try {
            Doctor doctor = entityFinder.getDoctorByUser(user);
            Appointment appointment = appointmentRepository.findByIdAndDoctorClinic_Doctor(appointmentId, doctor)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found"));

            AppointmentDetailForDoctorResponse.PatientInfo patientInfo = new AppointmentDetailForDoctorResponse.PatientInfo(
                    appointment.getPatient().getUser().getFirstName() + " " + appointment.getPatient().getUser().getLastName(),
                    appointment.getPatient().getGender(),
                    appointment.getPatient().getDateOfBirth(),
                    appointment.getPatient().getUser().getPhone()
            );

            return AppointmentDetailForDoctorResponse.builder()
                    .appointmentId(appointment.getId())
                    .patient(patientInfo)
                    .consultationType(appointment.getConsultationType().getName())
                    .appointmentStart(appointment.getAppointmentStart())
                    .appointmentEnd(appointment.getAppointmentEnd())
                    .status(appointment.getStatus())
                    .reasonForVisit(appointment.getReasonForVisit())
                    .doctorNotes(appointment.getDoctorNotes())
                    .build();
        } catch (ResponseStatusException e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found");
        }
    }

    @Transactional
    public AppointmentResponse cancelAppointment(String email, Long appointmentId) {
        User user = entityFinder.getUserByEmail(email);

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found"));

        // Check if patient owns this appointment
        if (appointment.getPatient().getUser().getEmail().equals(email)) {
            return updateStatus(appointment, AppointmentStatus.CANCELLED);
        }

        // Check if doctor can access this appointment
        Doctor doctor = entityFinder.getDoctorByUser(user);
        if (isAppointmentOwnedByDoctor(appointment, doctor)) {
            return updateStatus(appointment, AppointmentStatus.CANCELLED);
        }

        // Not owned by this user
        throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found");
    }

    @Transactional
    public AppointmentResponse completeAppointment(String email, Long appointmentId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found"));

        if (!isAppointmentOwnedByDoctor(appointment, doctor)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found");
        }

        return updateStatus(appointment, AppointmentStatus.COMPLETED);
    }

    @Transactional
    public AppointmentResponse markNoShow(String email, Long appointmentId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found"));

        if (!isAppointmentOwnedByDoctor(appointment, doctor)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found");
        }

        return updateStatus(appointment, AppointmentStatus.NO_SHOW);
    }

    @Transactional
    public DoctorNotesResponse updateDoctorNotes(
            String email,
            Long appointmentId,
            UpdateDoctorNotesRequest request
    ) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Appointment appointment = appointmentRepository.findByIdAndDoctorClinic_Doctor(appointmentId, doctor)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found"));

        appointment.setDoctorNotes(request.doctorNotes());
        appointment.setUpdatedAt(LocalDateTime.now());

        Appointment updatedAppointment = appointmentRepository.save(appointment);

        return DoctorNotesResponse.builder()
                .appointmentId(updatedAppointment.getId())
                .doctorNotes(updatedAppointment.getDoctorNotes())
                .build();
    }

    private AppointmentResponse updateStatus(Appointment appointment, AppointmentStatus targetStatus) {
        validateStatusTransition(appointment, targetStatus);

        appointment.setStatus(targetStatus);
        appointment.setUpdatedAt(LocalDateTime.now());
        Appointment updatedAppointment = appointmentRepository.save(appointment);

        return toAppointmentResponse(updatedAppointment);
    }

    private void validateStatusTransition(Appointment appointment, AppointmentStatus targetStatus) {
        AppointmentStatus currentStatus = appointment.getStatus();

        // Only allow transitions from BOOKED
        if (currentStatus != AppointmentStatus.BOOKED) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Appointment status transition is not allowed"
            );
        }

        // All transitions from BOOKED are allowed (CANCELLED, COMPLETED, NO_SHOW)
        if (targetStatus != AppointmentStatus.CANCELLED &&
            targetStatus != AppointmentStatus.COMPLETED &&
            targetStatus != AppointmentStatus.NO_SHOW) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Appointment status transition is not allowed"
            );
        }
    }

    private boolean isAppointmentOwnedByDoctor(Appointment appointment, Doctor doctor) {
        return appointment.getDoctorClinic().getDoctor().getId().equals(doctor.getId());
    }

    private void verifySlotExists(LocalDateTime requestedStart, List<AvailableSlotResponse> availableSlots) {
        boolean slotExists = availableSlots.stream()
                .anyMatch(slot -> {
                    LocalDateTime slotStart = requestedStart.toLocalDate().atTime(slot.startTime());
                    return slotStart.equals(requestedStart);
                });

        if (!slotExists) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Selected time slot is not available");
        }
    }

    private AppointmentResponse toAppointmentResponse(Appointment appointment) {
        Clinic clinic = appointment.getDoctorClinic().getClinic();
        String clinicAddress = Stream.of(
                clinic.getAddressLine1(),
                clinic.getAddressLine2(),
                clinic.getCity(),
                clinic.getState(),
                clinic.getPincode()
        ).filter(s -> s != null && !s.isBlank()).collect(Collectors.joining(", "));

        BigDecimal consultationFee = appointment.getConsultationType() != null
                ? appointment.getConsultationType().getFee()
                : null;

        return AppointmentResponse.builder()
                .id(appointment.getId())
                .doctorName(appointment.getDoctorClinic().getDoctor().getUser().getFirstName()
                        + " " + appointment.getDoctorClinic().getDoctor().getUser().getLastName())
                .clinicName(clinic.getName())
                .clinicAddress(clinicAddress)
                .consultationType(appointment.getConsultationType().getName())
                .consultationFee(consultationFee)
                .appointmentStart(appointment.getAppointmentStart())
                .appointmentEnd(appointment.getAppointmentEnd())
                .status(appointment.getStatus())
                .reasonForVisit(appointment.getReasonForVisit())
                .doctorNotes(appointment.getDoctorNotes())
                .createdAt(appointment.getCreatedAt())
                .build();
    }

    private AppointmentSummaryResponse toAppointmentSummaryResponse(Appointment appointment) {
        return AppointmentSummaryResponse.builder()
                .id(appointment.getId())
                .doctorName(appointment.getDoctorClinic().getDoctor().getUser().getFirstName()
                        + " " + appointment.getDoctorClinic().getDoctor().getUser().getLastName())
                .clinicName(appointment.getDoctorClinic().getClinic().getName())
                .consultationType(appointment.getConsultationType().getName())
                .appointmentStart(appointment.getAppointmentStart())
                .appointmentEnd(appointment.getAppointmentEnd())
                .status(appointment.getStatus())
                .build();
    }
}
