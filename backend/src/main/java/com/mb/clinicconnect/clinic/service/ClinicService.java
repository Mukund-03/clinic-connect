package com.mb.clinicconnect.clinic.service;

import com.mb.clinicconnect.clinic.dto.ClinicResponse;
import com.mb.clinicconnect.clinic.dto.ClinicSummaryResponse;
import com.mb.clinicconnect.clinic.dto.CreateClinicRequest;
import com.mb.clinicconnect.clinic.dto.UpdateClinicRequest;
import com.mb.clinicconnect.clinic.entity.Clinic;
import com.mb.clinicconnect.clinic.repository.ClinicRepository;
import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.entity.DoctorClinic;
import com.mb.clinicconnect.user.entity.User;
import jakarta.persistence.EntityManager;
import java.time.LocalDateTime;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class ClinicService {

    private final EntityFinder entityFinder;
    private final ClinicRepository clinicRepository;
    private final EntityManager entityManager;

    @Transactional
    public ClinicResponse createClinic(String email, CreateClinicRequest request) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        validatePhoneIsAvailable(request.phone(), null);

        LocalDateTime now = LocalDateTime.now();
        Clinic clinic = Clinic.builder()
                .name(request.name())
                .addressLine1(request.addressLine1())
                .addressLine2(request.addressLine2())
                .city(request.city())
                .state(request.state())
                .pincode(request.pincode())
                .latitude(request.latitude())
                .longitude(request.longitude())
                .phone(request.phone())
                .description(request.description())
                .createdAt(now)
                .updatedAt(now)
                .build();

        Clinic savedClinic = clinicRepository.save(clinic);

        DoctorClinic doctorClinic = DoctorClinic.builder()
                .doctor(doctor)
                .clinic(savedClinic)
                .build();

        entityManager.persist(doctorClinic);

        return toResponse(savedClinic);
    }

    @Transactional(readOnly = true)
    public List<ClinicSummaryResponse> getCurrentDoctorClinics(String email) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        return clinicRepository.findDistinctByDoctorClinics_DoctorOrderByNameAsc(doctor).stream()
                .map(this::toSummaryResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ClinicResponse getCurrentDoctorClinic(String email, Long clinicId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Clinic clinic = getClinicOwnedByDoctor(clinicId, doctor);
        return toResponse(clinic);
    }

    @Transactional
    public ClinicResponse updateClinic(String email, Long clinicId, UpdateClinicRequest request) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Clinic clinic = getClinicOwnedByDoctor(clinicId, doctor);
        validatePhoneIsAvailable(request.phone(), clinic.getId());

        clinic.setName(request.name());
        clinic.setAddressLine1(request.addressLine1());
        clinic.setAddressLine2(request.addressLine2());
        clinic.setCity(request.city());
        clinic.setState(request.state());
        clinic.setPincode(request.pincode());
        clinic.setLatitude(request.latitude());
        clinic.setLongitude(request.longitude());
        clinic.setPhone(request.phone());
        clinic.setDescription(request.description());
        clinic.setUpdatedAt(LocalDateTime.now());

        Clinic savedClinic = clinicRepository.save(clinic);
        return toResponse(savedClinic);
    }

    @Transactional
    public void deleteClinic(String email, Long clinicId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Clinic clinic = getClinicOwnedByDoctor(clinicId, doctor);
        clinicRepository.delete(clinic);
    }

    private Clinic getClinicOwnedByDoctor(Long clinicId, Doctor doctor) {
        return clinicRepository.findByIdAndDoctorClinics_Doctor(clinicId, doctor)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Clinic not found"));
    }

    private void validatePhoneIsAvailable(String phone, Long currentClinicId) {
        if (phone == null || phone.isBlank()) {
            return;
        }

        clinicRepository.findByPhone(phone)
                .filter(clinic -> !clinic.getId().equals(currentClinicId))
                .ifPresent(clinic -> {
                    throw new ResponseStatusException(HttpStatus.CONFLICT, "Clinic phone number is already in use");
                });
    }

    private ClinicSummaryResponse toSummaryResponse(Clinic clinic) {
        return ClinicSummaryResponse.builder()
                .id(clinic.getId())
                .name(clinic.getName())
                .build();
    }

    private ClinicResponse toResponse(Clinic clinic) {
        return ClinicResponse.builder()
                .id(clinic.getId())
                .name(clinic.getName())
                .addressLine1(clinic.getAddressLine1())
                .addressLine2(clinic.getAddressLine2())
                .city(clinic.getCity())
                .state(clinic.getState())
                .pincode(clinic.getPincode())
                .latitude(clinic.getLatitude())
                .longitude(clinic.getLongitude())
                .phone(clinic.getPhone())
                .description(clinic.getDescription())
                .build();
    }
}
