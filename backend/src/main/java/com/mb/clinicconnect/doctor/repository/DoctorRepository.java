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

    // Native SQL is used only for PostgreSQL pg_trgm operators/functions and relevance ordering.
    @Query(value = """
            with search_candidates as (
                select
                    doctor.id as doctor_id,
                    lower(coalesce(app_user.first_name, '') || ' ' || coalesce(app_user.last_name, '')) as doctor_name,
                    lower(coalesce(clinic.name, '')) as clinic_name,
                    lower(coalesce(app_user.first_name, '')) as first_name_sort,
                    lower(coalesce(app_user.last_name, '')) as last_name_sort
                from doctors doctor
                join users app_user on app_user.id = doctor.user_id
                left join doctor_clinics doctor_clinic on doctor_clinic.doctor_id = doctor.id
                left join clinics clinic on clinic.id = doctor_clinic.clinic_id
                where (
                        :specialization is null
                        or exists (
                            select 1
                            from doctor_specializations doctor_specialization
                            join specializations specialization on specialization.id = doctor_specialization.specialization_id
                            where doctor_specialization.doctor_id = doctor.id
                              and lower(specialization.name) like :specialization
                        )
                  )
            ),
            ranked_doctors as (
                select
                    search_candidate.doctor_id,
                    greatest(
                        similarity(search_candidate.doctor_name, :query),
                        max(similarity(search_candidate.clinic_name, :query))
                    ) as relevance,
                    search_candidate.first_name_sort,
                    search_candidate.last_name_sort
                from search_candidates search_candidate
                where (
                        :query is null
                        or similarity(search_candidate.doctor_name, :query) >= 0.10
                        or similarity(search_candidate.clinic_name, :query) >= 0.10
                  )
                group by
                    search_candidate.doctor_id,
                    search_candidate.doctor_name,
                    search_candidate.first_name_sort,
                    search_candidate.last_name_sort
            )
            select ranked_doctors.doctor_id
            from ranked_doctors
            order by
                case when :query is null then 0 else ranked_doctors.relevance end desc,
                ranked_doctors.first_name_sort asc,
                ranked_doctors.last_name_sort asc
            """, nativeQuery = true)
    List<Long> searchDoctorCardIds(
            @Param("query") String query,
            @Param("specialization") String specialization
    );

    @Query("""
            select distinct doctor
            from Doctor doctor
            join fetch doctor.user user
            left join fetch doctor.specializations specialization
            left join fetch doctor.doctorClinics doctorClinic
            left join fetch doctorClinic.clinic clinic
            left join fetch doctorClinic.consultationTypes consultationType
            where doctor.id in :doctorIds
            """)
    List<Doctor> findDoctorCardsByIdIn(@Param("doctorIds") List<Long> doctorIds);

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
