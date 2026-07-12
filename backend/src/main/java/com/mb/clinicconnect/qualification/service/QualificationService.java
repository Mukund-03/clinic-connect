package com.mb.clinicconnect.qualification.service;

import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.qualification.dto.CreateQualificationRequest;
import com.mb.clinicconnect.qualification.dto.QualificationResponse;
import com.mb.clinicconnect.qualification.dto.UpdateQualificationRequest;
import com.mb.clinicconnect.qualification.entity.Qualification;
import com.mb.clinicconnect.qualification.repository.QualificationRepository;
import com.mb.clinicconnect.user.entity.User;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class QualificationService {

    private final EntityFinder entityFinder;
    private final QualificationRepository qualificationRepository;

    public List<QualificationResponse> getCurrentDoctorQualifications(String email) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        return qualificationRepository.findAllByDoctor(doctor).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public QualificationResponse createCurrentDoctorQualification(String email, CreateQualificationRequest request) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Qualification qualification = Qualification.builder()
                .doctor(doctor)
                .degreeName(request.degreeName())
                .institution(request.institution())
                .yearOfCompletion(request.yearOfCompletion())
                .build();

        Qualification savedQualification = qualificationRepository.save(qualification);
        return toResponse(savedQualification);
    }

    @Transactional
    public QualificationResponse updateCurrentDoctorQualification(
            String email,
            Long qualificationId,
            UpdateQualificationRequest request
    ) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Qualification qualification = qualificationRepository.findByIdAndDoctor(qualificationId, doctor)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Qualification not found"));

        qualification.setDegreeName(request.degreeName());
        qualification.setInstitution(request.institution());
        qualification.setYearOfCompletion(request.yearOfCompletion());

        Qualification savedQualification = qualificationRepository.save(qualification);
        return toResponse(savedQualification);
    }

    @Transactional
    public void deleteCurrentDoctorQualification(String email, Long qualificationId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Qualification qualification = qualificationRepository.findByIdAndDoctor(qualificationId, doctor)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Qualification not found"));

        qualificationRepository.delete(qualification);
    }

    private QualificationResponse toResponse(Qualification qualification) {
        return QualificationResponse.builder()
                .id(qualification.getId())
                .degreeName(qualification.getDegreeName())
                .institution(qualification.getInstitution())
                .yearOfCompletion(qualification.getYearOfCompletion())
                .build();
    }
}
