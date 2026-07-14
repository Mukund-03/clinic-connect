package com.mb.clinicconnect.consultation.repository;

import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.entity.DoctorClinic;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConsultationTypeRepository extends JpaRepository<ConsultationType, Long> {

    List<ConsultationType> findAllByDoctorClinicOrderByNameAsc(DoctorClinic doctorClinic);

    Optional<ConsultationType> findByIdAndDoctorClinic_Doctor(Long id, Doctor doctor);

    boolean existsByDoctorClinicAndNameIgnoreCase(DoctorClinic doctorClinic, String name);

    boolean existsByDoctorClinicAndNameIgnoreCaseAndIdNot(DoctorClinic doctorClinic, String name, Long id);
}
