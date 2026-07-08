package com.mb.clinicconnect.patient.repository;

import com.mb.clinicconnect.patient.entity.Patient;
import com.mb.clinicconnect.user.entity.User;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientRepository extends JpaRepository<Patient, Long> {

    Optional<Patient> findByUser(User user);
}
