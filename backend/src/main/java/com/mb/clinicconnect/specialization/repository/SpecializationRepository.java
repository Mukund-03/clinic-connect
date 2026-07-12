package com.mb.clinicconnect.specialization.repository;

import com.mb.clinicconnect.specialization.entity.Specialization;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SpecializationRepository extends JpaRepository<Specialization, Long> {

    List<Specialization> findAllByOrderByNameAsc();

    List<Specialization> findAllByIdIn(Collection<Long> ids);
}
