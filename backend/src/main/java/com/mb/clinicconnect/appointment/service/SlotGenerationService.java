package com.mb.clinicconnect.appointment.service;

import com.mb.clinicconnect.appointment.dto.AvailableSlotResponse;
import com.mb.clinicconnect.appointment.repository.AppointmentRepository;
import com.mb.clinicconnect.availability.entity.AvailabilityException;
import com.mb.clinicconnect.availability.entity.AvailabilityRule;
import com.mb.clinicconnect.availability.repository.AvailabilityExceptionRepository;
import com.mb.clinicconnect.availability.repository.AvailabilityRuleRepository;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.entity.AppointmentStatus;
import com.mb.clinicconnect.entity.AvailabilityType;
import com.mb.clinicconnect.entity.DoctorClinic;
import com.mb.clinicconnect.entity.Appointment;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SlotGenerationService {

    private final AvailabilityRuleRepository availabilityRuleRepository;
    private final AvailabilityExceptionRepository availabilityExceptionRepository;
    private final AppointmentRepository appointmentRepository;

    public List<AvailableSlotResponse> generateAvailableSlots(ConsultationType consultationType, LocalDate date) {
        DoctorClinic doctorClinic = consultationType.getDoctorClinic();
        Short dayOfWeek = (short) date.getDayOfWeek().getValue();

        List<Interval> availableIntervals = availabilityRuleRepository
                .findAllByDoctorClinicAndConsultationTypeAndDayOfWeekOrderByStartTimeAsc(
                        doctorClinic,
                        consultationType,
                        dayOfWeek
                )
                .stream()
                .map(rule -> toInterval(rule, date))
                .toList();

        LocalDateTime rangeStart = date.atStartOfDay();
        LocalDateTime rangeEnd = date.plusDays(1).atStartOfDay();

        List<AvailabilityException> exceptions = availabilityExceptionRepository
                .findAffectingConsultationTypeOnDate(doctorClinic, consultationType, rangeStart, rangeEnd);

        List<Interval> unavailableIntervals = exceptions.stream()
                .filter(exception -> exception.getType() == AvailabilityType.UNAVAILABLE)
                .map(exception -> toClippedInterval(exception, rangeStart, rangeEnd))
                .toList();

        List<Interval> additionalAvailableIntervals = exceptions.stream()
                .filter(exception -> exception.getType() == AvailabilityType.AVAILABLE)
                .map(exception -> toClippedInterval(exception, rangeStart, rangeEnd))
                .toList();

        List<Interval> adjustedIntervals = new ArrayList<>(availableIntervals);
        for (Interval unavailableInterval : unavailableIntervals) {
            adjustedIntervals = subtract(adjustedIntervals, unavailableInterval);
        }

        adjustedIntervals.addAll(additionalAvailableIntervals);
        adjustedIntervals = merge(adjustedIntervals);

        List<AvailableSlotResponse> generatedSlots = splitIntoSlots(adjustedIntervals, Duration.ofMinutes(consultationType.getSlotDurationMinutes()));

        return filterOutBookedSlots(generatedSlots, consultationType, date);
    }

    private List<AvailableSlotResponse> filterOutBookedSlots(
            List<AvailableSlotResponse> slots,
            ConsultationType consultationType,
            LocalDate date
    ) {
        LocalDateTime rangeStart = date.atStartOfDay();
        LocalDateTime rangeEnd = date.plusDays(1).atStartOfDay();

        List<Appointment> bookedAppointments = appointmentRepository
                .findAllByConsultationTypeAndStatusAndAppointmentStartBetweenOrderByAppointmentStartAsc(
                        consultationType,
                        AppointmentStatus.BOOKED,
                        rangeStart,
                        rangeEnd
                );

        Set<LocalDateTime> bookedStartTimes = new HashSet<>();
        for (Appointment appointment : bookedAppointments) {
            bookedStartTimes.add(appointment.getAppointmentStart());
        }

        return slots.stream()
                .filter(slot -> {
                    LocalDateTime slotStartDateTime = date.atTime(slot.startTime());
                    return !bookedStartTimes.contains(slotStartDateTime);
                })
                .toList();
    }

    private Interval toInterval(AvailabilityRule rule, LocalDate date) {
        return new Interval(
                LocalDateTime.of(date, rule.getStartTime()),
                LocalDateTime.of(date, rule.getEndTime())
        );
    }

    private Interval toClippedInterval(
            AvailabilityException exception,
            LocalDateTime rangeStart,
            LocalDateTime rangeEnd
    ) {
        LocalDateTime start = exception.getStartDatetime().isBefore(rangeStart)
                ? rangeStart
                : exception.getStartDatetime();
        LocalDateTime end = exception.getEndDatetime().isAfter(rangeEnd)
                ? rangeEnd
                : exception.getEndDatetime();

        return new Interval(start, end);
    }

    private List<Interval> subtract(List<Interval> intervals, Interval blockedInterval) {
        List<Interval> result = new ArrayList<>();

        for (Interval interval : intervals) {
            if (!interval.overlaps(blockedInterval)) {
                result.add(interval);
                continue;
            }

            if (blockedInterval.start().isAfter(interval.start())) {
                result.add(new Interval(interval.start(), blockedInterval.start()));
            }

            if (blockedInterval.end().isBefore(interval.end())) {
                result.add(new Interval(blockedInterval.end(), interval.end()));
            }
        }

        return result;
    }

    private List<Interval> merge(List<Interval> intervals) {
        List<Interval> sortedIntervals = intervals.stream()
                .filter(interval -> interval.start().isBefore(interval.end()))
                .sorted(Comparator.comparing(Interval::start))
                .toList();

        List<Interval> mergedIntervals = new ArrayList<>();
        for (Interval interval : sortedIntervals) {
            if (mergedIntervals.isEmpty()) {
                mergedIntervals.add(interval);
                continue;
            }

            Interval lastInterval = mergedIntervals.getLast();
            if (!interval.start().isAfter(lastInterval.end())) {
                mergedIntervals.set(
                        mergedIntervals.size() - 1,
                        new Interval(lastInterval.start(), max(lastInterval.end(), interval.end()))
                );
            } else {
                mergedIntervals.add(interval);
            }
        }

        return mergedIntervals;
    }

    private List<AvailableSlotResponse> splitIntoSlots(List<Interval> intervals, Duration slotDuration) {
        List<AvailableSlotResponse> slots = new ArrayList<>();

        for (Interval interval : intervals) {
            LocalDateTime slotStart = interval.start();
            LocalDateTime slotEnd = slotStart.plus(slotDuration);

            while (!slotEnd.isAfter(interval.end())) {
                slots.add(AvailableSlotResponse.builder()
                        .startTime(slotStart.toLocalTime())
                        .endTime(slotEnd.toLocalTime())
                        .build());

                slotStart = slotEnd;
                slotEnd = slotStart.plus(slotDuration);
            }
        }

        return slots.stream()
                .sorted(Comparator.comparing(AvailableSlotResponse::startTime))
                .toList();
    }

    private LocalDateTime max(LocalDateTime first, LocalDateTime second) {
        return first.isAfter(second) ? first : second;
    }

    private record Interval(LocalDateTime start, LocalDateTime end) {

        private boolean overlaps(Interval other) {
            return start.isBefore(other.end()) && end.isAfter(other.start());
        }
    }
}
