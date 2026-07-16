package com.mb.clinicconnect.common.service;

import com.mb.clinicconnect.availability.entity.AvailabilityException;
import com.mb.clinicconnect.availability.entity.AvailabilityRule;
import com.mb.clinicconnect.availability.repository.AvailabilityExceptionRepository;
import com.mb.clinicconnect.availability.repository.AvailabilityRuleRepository;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.consultation.repository.ConsultationTypeRepository;
import com.mb.clinicconnect.doctor.repository.DoctorRepository;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.entity.DoctorClinic;
import jakarta.persistence.EntityManager;
import com.mb.clinicconnect.patient.entity.Patient;
import com.mb.clinicconnect.patient.repository.PatientRepository;
import com.mb.clinicconnect.user.entity.User;
import com.mb.clinicconnect.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class EntityFinder {

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final ConsultationTypeRepository consultationTypeRepository;
    private final AvailabilityRuleRepository availabilityRuleRepository;
    private final AvailabilityExceptionRepository availabilityExceptionRepository;
    private final EntityManager entityManager;

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }

    public Patient getPatientByUser(User user) {
        return patientRepository.findByUser(user)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Patient profile not found"));
    }

    public Doctor getDoctorByUser(User user) {
        return doctorRepository.findByUser(user)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Doctor profile not found"));
    }

    public DoctorClinic getDoctorClinicByClinicIdAndDoctor(Long clinicId, Doctor doctor) {
        return entityManager.createQuery(
                        """
                        select doctorClinic
                        from DoctorClinic doctorClinic
                        where doctorClinic.clinic.id = :clinicId
                          and doctorClinic.doctor = :doctor
                        """,
                        DoctorClinic.class
                )
                .setParameter("clinicId", clinicId)
                .setParameter("doctor", doctor)
                .getResultStream()
                .findFirst()
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Clinic not found"));
    }

    public ConsultationType getConsultationTypeByIdAndDoctor(Long consultationTypeId, Doctor doctor) {
        return consultationTypeRepository.findByIdAndDoctorClinic_Doctor(consultationTypeId, doctor)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Consultation type not found"));
    }

    public ConsultationType getConsultationTypeById(Long consultationTypeId) {
        return consultationTypeRepository.findById(consultationTypeId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Consultation type not found"));
    }

    public AvailabilityRule getAvailabilityRuleByIdAndDoctor(Long availabilityRuleId, Doctor doctor) {
        return availabilityRuleRepository.findByIdAndDoctorClinic_Doctor(availabilityRuleId, doctor)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Availability rule not found"));
    }

    public AvailabilityException getAvailabilityExceptionByIdAndDoctor(Long exceptionId, Doctor doctor) {
        return availabilityExceptionRepository.findByIdAndDoctorClinic_Doctor(exceptionId, doctor)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Availability exception not found"));
    }
}
