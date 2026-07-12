package com.mb.clinicconnect.qualification.repository;

import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.qualification.entity.Qualification;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QualificationRepository extends JpaRepository<Qualification, Long> {

    List<Qualification> findAllByDoctor(Doctor doctor);

    Optional<Qualification> findByIdAndDoctor(Long id, Doctor doctor);
}
