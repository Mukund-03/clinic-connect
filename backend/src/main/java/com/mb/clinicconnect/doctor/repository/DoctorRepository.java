package com.mb.clinicconnect.doctor.repository;

import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.user.entity.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {

    Optional<Doctor> findByUser(User user);

    @Query("""
            select distinct doctor
            from Doctor doctor
            join fetch doctor.user user
            left join fetch doctor.specializations specialization
            left join fetch doctor.doctorClinics doctorClinic
            left join fetch doctorClinic.clinic clinic
            left join fetch doctorClinic.consultationTypes consultationType
            where (:name is null or lower(concat(coalesce(user.firstName, ''), ' ', coalesce(user.lastName, ''))) like :name)
              and (
                    :specialization is null
                    or exists (
                        select 1
                        from Doctor specializationDoctor
                        join specializationDoctor.specializations matchingSpecialization
                        where specializationDoctor = doctor
                          and lower(matchingSpecialization.name) like :specialization
                    )
              )
              and (
                    :clinic is null
                    or exists (
                        select 1
                        from Doctor clinicDoctor
                        join clinicDoctor.doctorClinics matchingDoctorClinic
                        join matchingDoctorClinic.clinic matchingClinic
                        where clinicDoctor = doctor
                          and lower(matchingClinic.name) like :clinic
                    )
              )
            order by user.firstName asc, user.lastName asc
            """)
    List<Doctor> searchDoctorCards(
            @Param("name") String name,
            @Param("specialization") String specialization,
            @Param("clinic") String clinic
    );

    @Query("""
            select distinct doctor
            from Doctor doctor
            join fetch doctor.user user
            left join fetch doctor.qualifications qualification
            left join fetch doctor.specializations specialization
            left join fetch doctor.doctorClinics doctorClinic
            left join fetch doctorClinic.clinic clinic
            left join fetch doctorClinic.consultationTypes consultationType
            where doctor.id = :doctorId
            """)
    Optional<Doctor> findPublicProfileById(@Param("doctorId") Long doctorId);
}
