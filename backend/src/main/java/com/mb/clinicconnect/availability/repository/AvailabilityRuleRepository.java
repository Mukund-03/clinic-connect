package com.mb.clinicconnect.availability.repository;

import com.mb.clinicconnect.availability.entity.AvailabilityRule;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.entity.DoctorClinic;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AvailabilityRuleRepository extends JpaRepository<AvailabilityRule, Long> {

    List<AvailabilityRule> findAllByDoctorClinicOrderByDayOfWeekAscStartTimeAsc(DoctorClinic doctorClinic);

    List<AvailabilityRule> findAllByDoctorClinicAndConsultationTypeAndDayOfWeekOrderByStartTimeAsc(
            DoctorClinic doctorClinic,
            com.mb.clinicconnect.consultation.entity.ConsultationType consultationType,
            Short dayOfWeek
    );

    Optional<AvailabilityRule> findByIdAndDoctorClinic_Doctor(Long id, Doctor doctor);

    @Query("""
            select count(rule) > 0
            from AvailabilityRule rule
            where rule.doctorClinic = :doctorClinic
              and rule.dayOfWeek = :dayOfWeek
              and :startTime < rule.endTime
              and :endTime > rule.startTime
            """)
    boolean existsOverlappingRule(
            @Param("doctorClinic") DoctorClinic doctorClinic,
            @Param("dayOfWeek") Short dayOfWeek,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime
    );

    @Query("""
            select count(rule) > 0
            from AvailabilityRule rule
            where rule.doctorClinic = :doctorClinic
              and rule.dayOfWeek = :dayOfWeek
              and rule.id <> :excludedRuleId
              and :startTime < rule.endTime
              and :endTime > rule.startTime
            """)
    boolean existsOverlappingRuleExcludingId(
            @Param("doctorClinic") DoctorClinic doctorClinic,
            @Param("dayOfWeek") Short dayOfWeek,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime,
            @Param("excludedRuleId") Long excludedRuleId
    );
}
