package com.mb.clinicconnect.appointment.service;

import com.mb.clinicconnect.appointment.dto.AvailableSlotResponse;
import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AvailableSlotService {

    private final EntityFinder entityFinder;
    private final SlotGenerationService slotGenerationService;

    @Transactional(readOnly = true)
    public List<AvailableSlotResponse> getAvailableSlots(Long consultationTypeId, LocalDate date) {
        ConsultationType consultationType = entityFinder.getConsultationTypeById(consultationTypeId);
        return slotGenerationService.generateAvailableSlots(consultationType, date);
    }
}
