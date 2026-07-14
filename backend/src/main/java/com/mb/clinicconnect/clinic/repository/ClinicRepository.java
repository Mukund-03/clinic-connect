package com.mb.clinicconnect.clinic.repository;

import com.mb.clinicconnect.clinic.entity.Clinic;
import com.mb.clinicconnect.doctor.entity.Doctor;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClinicRepository extends JpaRepository<Clinic, Long> {

    List<Clinic> findDistinctByDoctorClinics_DoctorOrderByNameAsc(Doctor doctor);

    Optional<Clinic> findByIdAndDoctorClinics_Doctor(Long id, Doctor doctor);

    Optional<Clinic> findByPhone(String phone);
}
