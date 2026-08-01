import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from 'antd';
import { ArrowLeftOutlined, ReloadOutlined, UserOutlined } from '@ant-design/icons';
import {
  AppCard,
  EmptyState,
  PageContainer,
  PageHeader,
  SkeletonCard,
} from '../../../components/common';
import { useDoctorPublicProfile } from '../../doctors/hooks/useDoctorPublicProfile';
import { useAvailableSlots } from '../hooks/useAvailableSlots';
import { useBookAppointment } from '../hooks/useBookAppointment';
import BookingSection from '../components/BookingSection';
import ClinicSelector from '../components/ClinicSelector';
import ConsultationTypeSelector from '../components/ConsultationTypeSelector';
import AppointmentDateSelector from '../components/AppointmentDateSelector';
import SlotPicker from '../components/SlotPicker';
import AppointmentSummary from '../components/AppointmentSummary';
import BookingSuccess from '../components/BookingSuccess';
import {
  formatAppointmentDate,
  formatDateParam,
  formatSlotRange,
  buildAppointmentStart,
} from '../utils/appointmentTime';

/**
 * Progressive single-page booking flow.
 *
 * The page only orchestrates API calls: the doctor's clinics and consultation
 * types come from GET /doctors/:id, and every slot comes from
 * GET /consultation-types/:id/available-slots. No scheduling logic lives here.
 */
export function BookAppointmentPage() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const { doctor, isLoading, isError, refetch } = useDoctorPublicProfile(doctorId);

  const [selectedClinicId, setSelectedClinicId] = useState(null);
  const [selectedConsultationTypeId, setSelectedConsultationTypeId] = useState(null);
  const [selectedDate, setSelectedDate] = useState(() => formatDateParam(new Date()));
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [reasonForVisit, setReasonForVisit] = useState('');
  const [confirmedAppointment, setConfirmedAppointment] = useState(null);

  const clinics = doctor?.clinics ?? [];

  /*
   * Fewest-clicks defaults: a sole clinic (or a sole consultation type at the
   * chosen clinic) is not really a choice, so it resolves automatically.
   * Derived rather than written back into state — an auto-selecting effect
   * would fight the "Change" action and cascade renders.
   */
  const activeClinicId =
    selectedClinicId ?? (clinics.length === 1 ? clinics[0].clinicId : null);
  const selectedClinic = clinics.find((clinic) => clinic.clinicId === activeClinicId) ?? null;

  const consultationTypes = selectedClinic?.consultationTypes ?? [];
  const activeConsultationTypeId =
    selectedConsultationTypeId ??
    (consultationTypes.length === 1 ? consultationTypes[0].id : null);
  const selectedConsultationType =
    consultationTypes.find((type) => type.id === activeConsultationTypeId) ?? null;

  const {
    slots,
    isLoading: isLoadingSlots,
    isFetching: isFetchingSlots,
    isError: isSlotsError,
    refetch: refetchSlots,
  } = useAvailableSlots(activeConsultationTypeId, selectedDate);

  const bookAppointmentMutation = useBookAppointment();

  /* ── Cascade resets ─────────────────────────────────────── */

  const handleSelectClinic = (clinicId) => {
    setSelectedClinicId(clinicId);
    setSelectedConsultationTypeId(null);
    setSelectedSlot(null);
  };

  const handleSelectConsultationType = (consultationTypeId) => {
    setSelectedConsultationTypeId(consultationTypeId);
    // Slot duration differs per consultation type, so the previous grid no longer applies.
    setSelectedSlot(null);
  };

  const handleSelectDate = (date) => {
    setSelectedDate(date);
    setSelectedSlot(null);
  };

  const handleConfirm = () => {
    bookAppointmentMutation.mutate(
      {
        consultationTypeId: activeConsultationTypeId,
        appointmentStart: buildAppointmentStart(selectedDate, selectedSlot.startTime),
        reasonForVisit: reasonForVisit.trim() ? reasonForVisit.trim() : null,
      },
      {
        onSuccess: (appointment) => setConfirmedAppointment(appointment),
        onError: (error) => {
          // Someone else took the slot between render and confirm — the hook has
          // already invalidated the grid, so drop the stale selection.
          if (error?.response?.status === 409) {
            setSelectedSlot(null);
          }
        },
      }
    );
  };

  /* ── Section states ─────────────────────────────────────── */

  const clinicStatus = activeClinicId ? 'complete' : 'active';
  const consultationTypeStatus = !activeClinicId
    ? 'locked'
    : activeConsultationTypeId
      ? 'complete'
      : 'active';
  const dateStatus = !activeConsultationTypeId
    ? 'locked'
    : selectedSlot
      ? 'complete'
      : 'active';
  const slotStatus = !activeConsultationTypeId || !selectedDate
    ? 'locked'
    : selectedSlot
      ? 'complete'
      : 'active';
  const summaryStatus = selectedSlot ? 'active' : 'locked';

  /* ── Render ─────────────────────────────────────────────── */

  return (
    <PageContainer>
      <div>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(`/doctors/${doctorId}`)}
          style={{ paddingLeft: 0, color: 'var(--color-text-secondary)', fontWeight: 500 }}
        >
          Back to Doctor Profile
        </Button>
      </div>

      {isLoading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <SkeletonCard lines={2} />
          <SkeletonCard lines={3} />
          <SkeletonCard lines={3} />
        </div>
      )}

      {isError && !isLoading && (
        <AppCard padding="40px" style={{ textAlign: 'center' }}>
          <EmptyState
            icon={<UserOutlined style={{ fontSize: 40, color: 'var(--color-danger)' }} />}
            title="Doctor Profile Not Found"
            description="We could not retrieve this doctor's booking details."
            action={
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={() => refetch()}
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                Retry
              </Button>
            }
          />
        </AppCard>
      )}

      {!isLoading && !isError && doctor && confirmedAppointment && (
        <BookingSuccess
          appointment={confirmedAppointment}
          onViewAppointments={() => navigate('/appointments')}
          onBackToDashboard={() => navigate('/patient/dashboard')}
          onFindDoctors={() => navigate('/doctors')}
        />
      )}

      {!isLoading && !isError && doctor && !confirmedAppointment && (
        <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <PageHeader
            title="Book Appointment"
            subtitle={`${doctor.name}${
              doctor.specializations?.length ? ` · ${doctor.specializations.join(', ')}` : ''
            }`}
          />

          <BookingSection
            index={1}
            title="Select Clinic"
            subtitle="Choose where you would like to be seen."
            status={clinicStatus}
            summary={selectedClinic?.clinicName}
            onChange={clinics.length > 1 ? () => handleSelectClinic(null) : undefined}
          >
            <ClinicSelector
              clinics={clinics}
              selectedClinicId={activeClinicId}
              onSelect={handleSelectClinic}
            />
          </BookingSection>

          <BookingSection
            index={2}
            title="Select Consultation Type"
            subtitle="Each type has its own fee and appointment length."
            status={consultationTypeStatus}
            summary={
              selectedConsultationType &&
              `${selectedConsultationType.name} · ₹${Number(
                selectedConsultationType.consultationFee
              ).toLocaleString('en-IN')} · ${selectedConsultationType.slotDurationMinutes} min`
            }
            onChange={
              consultationTypes.length > 1
                ? () => handleSelectConsultationType(null)
                : undefined
            }
          >
            <ConsultationTypeSelector
              consultationTypes={consultationTypes}
              selectedConsultationTypeId={activeConsultationTypeId}
              onSelect={handleSelectConsultationType}
            />
          </BookingSection>

          <BookingSection
            index={3}
            title="Select Date"
            subtitle="Availability is checked against the doctor's live schedule."
            status={dateStatus}
            summary={selectedDate && formatAppointmentDate(selectedDate)}
            onChange={() => setSelectedSlot(null)}
          >
            <AppointmentDateSelector selectedDate={selectedDate} onSelect={handleSelectDate} />
          </BookingSection>

          <BookingSection
            index={4}
            title="Select Time Slot"
            subtitle="Slots are generated by the clinic's schedule and update in real time."
            status={slotStatus}
            summary={
              selectedSlot && formatSlotRange(selectedSlot.startTime, selectedSlot.endTime)
            }
            onChange={() => setSelectedSlot(null)}
          >
            <SlotPicker
              slots={slots}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              onSelect={setSelectedSlot}
              isLoading={isLoadingSlots}
              isFetching={isFetchingSlots}
              isError={isSlotsError}
              onRefresh={() => refetchSlots()}
            />
          </BookingSection>

          <BookingSection
            index={5}
            title="Review & Confirm"
            subtitle="Check the details below before confirming."
            status={summaryStatus}
          >
            <AppointmentSummary
              doctorName={doctor.name}
              clinic={selectedClinic}
              consultationType={selectedConsultationType}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              reasonForVisit={reasonForVisit}
              onReasonChange={setReasonForVisit}
              onConfirm={handleConfirm}
              isBooking={bookAppointmentMutation.isPending}
            />
          </BookingSection>
        </div>
      )}
    </PageContainer>
  );
}

export default BookAppointmentPage;
