package com.mb.clinicconnect.doctor.repository;

import com.mb.clinicconnect.entity.Doctor;
import com.mb.clinicconnect.user.entity.User;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {

    Optional<Doctor> findByUser(User user);
}
