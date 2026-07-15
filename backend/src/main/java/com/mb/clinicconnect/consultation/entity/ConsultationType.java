package com.mb.clinicconnect.consultation.entity;

import com.mb.clinicconnect.entity.Appointment;
import com.mb.clinicconnect.availability.entity.AvailabilityRule;
import com.mb.clinicconnect.availability.entity.AvailabilityException;
import com.mb.clinicconnect.entity.DoctorClinic;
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
import java.math.BigDecimal;
import java.time.LocalDateTime;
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
        name = "consultation_types",
        uniqueConstraints = @UniqueConstraint(
                name = "uq_consultation_type",
                columnNames = {"doctor_clinic_id", "name"}
        )
)
public class ConsultationType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "doctor_clinic_id", nullable = false)
    private DoctorClinic doctorClinic;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "fee", nullable = false, precision = 10, scale = 2)
    private BigDecimal fee;

    @Column(name = "slot_duration_minutes", nullable = false)
    private Short slotDurationMinutes;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Builder.Default
    @OneToMany(mappedBy = "consultationType", fetch = FetchType.LAZY)
    private Set<AvailabilityRule> availabilityRules = new LinkedHashSet<>();

    @Builder.Default
    @OneToMany(mappedBy = "consultationType", fetch = FetchType.LAZY)
    private Set<AvailabilityException> availabilityExceptions = new LinkedHashSet<>();

    @Builder.Default
    @OneToMany(mappedBy = "consultationType", fetch = FetchType.LAZY)
    private Set<Appointment> appointments = new LinkedHashSet<>();
}
