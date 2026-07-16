package com.mb.clinicconnect.availability.repository;

import com.mb.clinicconnect.availability.entity.AvailabilityException;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.entity.DoctorClinic;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AvailabilityExceptionRepository extends JpaRepository<AvailabilityException, Long> {

    List<AvailabilityException> findAllByDoctorClinicOrderByStartDatetimeAsc(DoctorClinic doctorClinic);

    Optional<AvailabilityException> findByIdAndDoctorClinic_Doctor(Long id, Doctor doctor);

    @Query("""
            select exception
            from AvailabilityException exception
            where exception.doctorClinic = :doctorClinic
              and (exception.consultationType is null or exception.consultationType = :consultationType)
              and :rangeStart < exception.endDatetime
              and :rangeEnd > exception.startDatetime
            order by exception.startDatetime asc
            """)
    List<AvailabilityException> findAffectingConsultationTypeOnDate(
            @Param("doctorClinic") DoctorClinic doctorClinic,
            @Param("consultationType") ConsultationType consultationType,
            @Param("rangeStart") LocalDateTime rangeStart,
            @Param("rangeEnd") LocalDateTime rangeEnd
    );

    @Query("""
            select count(exception) > 0
            from AvailabilityException exception
            where exception.doctorClinic = :doctorClinic
              and (
                    (:consultationType is null and exception.consultationType is null)
                    or exception.consultationType = :consultationType
              )
              and :startDateTime < exception.endDatetime
              and :endDateTime > exception.startDatetime
            """)
    boolean existsOverlappingException(
            @Param("doctorClinic") DoctorClinic doctorClinic,
            @Param("consultationType") ConsultationType consultationType,
            @Param("startDateTime") LocalDateTime startDateTime,
            @Param("endDateTime") LocalDateTime endDateTime
    );

    @Query("""
            select count(exception) > 0
            from AvailabilityException exception
            where exception.doctorClinic = :doctorClinic
              and exception.id <> :excludedExceptionId
              and (
                    (:consultationType is null and exception.consultationType is null)
                    or exception.consultationType = :consultationType
              )
              and :startDateTime < exception.endDatetime
              and :endDateTime > exception.startDatetime
            """)
    boolean existsOverlappingExceptionExcludingId(
            @Param("doctorClinic") DoctorClinic doctorClinic,
            @Param("consultationType") ConsultationType consultationType,
            @Param("startDateTime") LocalDateTime startDateTime,
            @Param("endDateTime") LocalDateTime endDateTime,
            @Param("excludedExceptionId") Long excludedExceptionId
    );
}
