package com.mb.clinicconnect.doctor.service;

import com.mb.clinicconnect.clinic.entity.Clinic;
import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.doctor.dto.DoctorProfileResponse;
import com.mb.clinicconnect.doctor.dto.DoctorPublicProfileResponse;
import com.mb.clinicconnect.doctor.dto.DoctorSearchResponse;
import com.mb.clinicconnect.doctor.dto.UpdateDoctorProfileRequest;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.doctor.repository.DoctorRepository;
import com.mb.clinicconnect.entity.DoctorClinic;
import com.mb.clinicconnect.user.entity.User;
import com.mb.clinicconnect.user.repository.UserRepository;
import java.math.BigDecimal;
import java.text.Normalizer;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.function.Function;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class DoctorService {

    private final EntityFinder entityFinder;
    private final UserRepository userRepository;
    private final DoctorRepository doctorRepository;

    public DoctorProfileResponse getCurrentDoctorProfile(String email) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        return DoctorProfileResponse.builder()
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .phone(user.getPhone())
                .profilePictureUrl(user.getProfilePictureUrl())
                .registrationNumber(doctor.getRegistrationNumber())
                .experienceYears(doctor.getExperienceYears())
                .bio(doctor.getBio())
                .build();
    }

    @Transactional(readOnly = true)
    public List<DoctorSearchResponse> searchDoctors(
            String query,
            String specialization
    ) {
        List<Long> doctorIds = doctorRepository.searchDoctorCardIds(
                normalizeQuery(query),
                toSearchPattern(specialization)
        );

        if (doctorIds.isEmpty()) {
            return List.of();
        }

        Map<Long, Doctor> doctorsById = doctorRepository.findDoctorCardsByIdIn(doctorIds).stream()
                .collect(java.util.stream.Collectors.toMap(Doctor::getId, Function.identity()));

        return doctorIds.stream()
                .map(doctorsById::get)
                .filter(Objects::nonNull)
                .map(this::toDoctorSearchResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public DoctorPublicProfileResponse getPublicDoctorProfile(Long doctorId) {
        Doctor doctor = doctorRepository.findPublicProfileById(doctorId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Doctor not found"));

        return toDoctorPublicProfileResponse(doctor);
    }

    @Transactional
    public DoctorProfileResponse updateCurrentDoctorProfile(String email, UpdateDoctorProfileRequest request) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        userRepository.findByPhone(request.phone())
                .filter(existingUser -> !existingUser.getId().equals(user.getId()))
                .ifPresent(existingUser -> {
                    throw new ResponseStatusException(HttpStatus.CONFLICT, "Phone number is already in use");
                });

        user.setFirstName(request.firstName());
        user.setLastName(request.lastName());
        user.setPhone(request.phone());
        user.setUpdatedAt(LocalDateTime.now());

        doctor.setExperienceYears(request.experienceYears());
        doctor.setBio(request.bio());

        userRepository.save(user);

        return DoctorProfileResponse.builder()
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .phone(user.getPhone())
                .profilePictureUrl(user.getProfilePictureUrl())
                .registrationNumber(doctor.getRegistrationNumber())
                .experienceYears(doctor.getExperienceYears())
                .bio(doctor.getBio())
                .build();
    }

    private DoctorSearchResponse toDoctorSearchResponse(Doctor doctor) {
        User user = doctor.getUser();

        return DoctorSearchResponse.builder()
                .doctorId(doctor.getId())
                .name(buildDoctorName(user))
                .specializations(doctor.getSpecializations().stream()
                        .map(specialization -> specialization.getName())
                        .sorted(String.CASE_INSENSITIVE_ORDER)
                        .toList())
                .clinics(doctor.getDoctorClinics().stream()
                        .map(doctorClinic -> doctorClinic.getClinic().getName())
                        .sorted(String.CASE_INSENSITIVE_ORDER)
                        .toList())
                .startingConsultationFee(getStartingConsultationFee(doctor))
                .build();
    }

    private DoctorPublicProfileResponse toDoctorPublicProfileResponse(Doctor doctor) {
        User user = doctor.getUser();

        return DoctorPublicProfileResponse.builder()
                .doctorId(doctor.getId())
                .name(buildDoctorName(user))
                .qualifications(doctor.getQualifications().stream()
                        .map(qualification -> qualification.getDegreeName())
                        .sorted(String.CASE_INSENSITIVE_ORDER)
                        .toList())
                .specializations(doctor.getSpecializations().stream()
                        .map(specialization -> specialization.getName())
                        .sorted(String.CASE_INSENSITIVE_ORDER)
                        .toList())
                .clinics(doctor.getDoctorClinics().stream()
                        .map(this::toClinicInfo)
                        .sorted(Comparator.comparing(
                                DoctorPublicProfileResponse.ClinicInfo::clinicName,
                                String.CASE_INSENSITIVE_ORDER
                        ))
                        .toList())
                .consultationTypes(doctor.getDoctorClinics().stream()
                        .flatMap(doctorClinic -> doctorClinic.getConsultationTypes().stream())
                        .map(this::toConsultationTypeInfo)
                        .sorted(Comparator
                                .comparing(
                                        DoctorPublicProfileResponse.ConsultationTypeInfo::name,
                                        String.CASE_INSENSITIVE_ORDER
                                )
                                .thenComparing(DoctorPublicProfileResponse.ConsultationTypeInfo::id))
                        .toList())
                .build();
    }

    private DoctorPublicProfileResponse.ClinicInfo toClinicInfo(DoctorClinic doctorClinic) {
        Clinic clinic = doctorClinic.getClinic();

        return DoctorPublicProfileResponse.ClinicInfo.builder()
                .clinicId(clinic.getId())
                .clinicName(clinic.getName())
                .address(buildClinicAddress(clinic))
                .build();
    }

    private DoctorPublicProfileResponse.ConsultationTypeInfo toConsultationTypeInfo(
            ConsultationType consultationType
    ) {
        return DoctorPublicProfileResponse.ConsultationTypeInfo.builder()
                .id(consultationType.getId())
                .name(consultationType.getName())
                .consultationFee(consultationType.getFee())
                .slotDurationMinutes(consultationType.getSlotDurationMinutes())
                .build();
    }

    private BigDecimal getStartingConsultationFee(Doctor doctor) {
        return doctor.getDoctorClinics().stream()
                .flatMap(doctorClinic -> doctorClinic.getConsultationTypes().stream())
                .map(ConsultationType::getFee)
                .filter(Objects::nonNull)
                .min(Comparator.naturalOrder())
                .orElse(null);
    }

    private String buildClinicAddress(Clinic clinic) {
        return List.of(
                        safeValue(clinic.getAddressLine1()),
                        safeValue(clinic.getAddressLine2()),
                        safeValue(clinic.getCity()),
                        safeValue(clinic.getState()),
                        safeValue(clinic.getPincode())
                )
                .stream()
                .filter(value -> !value.isBlank())
                .toList()
                .stream()
                .reduce((left, right) -> left + ", " + right)
                .orElse("");
    }

    private String buildDoctorName(User user) {
        String fullName = (safeValue(user.getFirstName()) + " " + safeValue(user.getLastName())).trim();
        return ("Dr. " + fullName).trim();
    }

    private String toSearchPattern(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }

        return "%" + value.trim().toLowerCase() + "%";
    }

    private String normalizeQuery(String query) {
        if (query == null || query.isBlank()) {
            return null;
        }

        String normalizedQuery = Normalizer.normalize(query, Normalizer.Form.NFKC)
                .trim()
                .replaceAll("\\s+", " ")
                .toLowerCase(Locale.ROOT);

        return normalizedQuery.isBlank() ? null : normalizedQuery;
    }

    private String safeValue(String value) {
        return value == null ? "" : value;
    }
}
