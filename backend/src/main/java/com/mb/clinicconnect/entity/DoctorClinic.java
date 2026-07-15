package com.mb.clinicconnect.entity;

import com.mb.clinicconnect.availability.entity.AvailabilityException;
import com.mb.clinicconnect.availability.entity.AvailabilityRule;
import com.mb.clinicconnect.clinic.entity.Clinic;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.doctor.entity.Doctor;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.util.LinkedHashSet;
import java.util.Set;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
        name = "doctor_clinics",
        uniqueConstraints = @UniqueConstraint(
                name = "uq_doctor_clinic",
                columnNames = {"doctor_id", "clinic_id"}
        )
)
public class DoctorClinic {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "clinic_id", nullable = false)
    private Clinic clinic;

    @Builder.Default
    @OneToMany(mappedBy = "doctorClinic", fetch = FetchType.LAZY)
    private Set<ConsultationType> consultationTypes = new LinkedHashSet<>();

    @Builder.Default
    @OneToMany(mappedBy = "doctorClinic", fetch = FetchType.LAZY)
    private Set<AvailabilityRule> availabilityRules = new LinkedHashSet<>();

    @Builder.Default
    @OneToMany(mappedBy = "doctorClinic", fetch = FetchType.LAZY)
    private Set<AvailabilityException> availabilityExceptions = new LinkedHashSet<>();

    @Builder.Default
    @OneToMany(mappedBy = "doctorClinic", fetch = FetchType.LAZY)
    private Set<Appointment> appointments = new LinkedHashSet<>();
}
