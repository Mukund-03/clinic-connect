import { Button, Input, Typography } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';
import { formatAppointmentDate, formatSlotRange } from '../utils/appointmentTime';

const { Text } = Typography;
const { TextArea } = Input;

const REASON_MAX_LENGTH = 1000;

function SummaryRow({ label, value, hint, emphasis = false, isLast = false }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 16,
        padding: '10px 0',
        borderBottom: isLast ? 'none' : '1px solid var(--color-border-light)',
      }}
    >
      <Text type="secondary" style={{ fontSize: 13, flexShrink: 0 }}>
        {label}
      </Text>
      <div style={{ textAlign: 'right', minWidth: 0 }}>
        <span
          style={{
            fontSize: emphasis ? 16 : 13,
            fontWeight: emphasis ? 700 : 500,
            color: emphasis ? 'var(--color-primary)' : 'var(--color-text-primary)',
          }}
        >
          {value}
        </span>
        {hint && (
          <Text
            type="secondary"
            style={{ display: 'block', fontSize: 12, lineHeight: 1.5, marginTop: 2 }}
          >
            {hint}
          </Text>
        )}
      </div>
    </div>
  );
}

/**
 * Review step. Every value is echoed from the doctor profile or from the slot
 * the backend returned — nothing here is computed. Duration comes from the
 * consultation type rather than differencing the slot boundaries.
 */
export function AppointmentSummary({
  doctorName,
  clinic,
  consultationType,
  selectedDate,
  selectedSlot,
  reasonForVisit,
  onReasonChange,
  onConfirm,
  isBooking,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <SummaryRow label="Doctor" value={doctorName} />
        <SummaryRow label="Clinic" value={clinic?.clinicName} hint={clinic?.address} />
        <SummaryRow label="Consultation Type" value={consultationType?.name} />
        <SummaryRow label="Date" value={formatAppointmentDate(selectedDate)} />
        <SummaryRow
          label="Time"
          value={formatSlotRange(selectedSlot?.startTime, selectedSlot?.endTime)}
        />
        <SummaryRow
          label="Duration"
          value={`${consultationType?.slotDurationMinutes} minutes`}
        />
        <SummaryRow
          label="Consultation Fee"
          value={`₹${Number(consultationType?.consultationFee ?? 0).toLocaleString('en-IN')}`}
          emphasis
          isLast
        />
      </div>

      <div>
        <Text
          style={{
            display: 'block',
            marginBottom: 6,
            fontSize: 13,
            fontWeight: 500,
            color: 'var(--color-text-secondary)',
          }}
        >
          Reason for visit (optional)
        </Text>
        <TextArea
          rows={3}
          value={reasonForVisit}
          onChange={(event) => onReasonChange(event.target.value)}
          maxLength={REASON_MAX_LENGTH}
          showCount
          placeholder="Briefly describe your symptoms or the reason for this consultation"
          style={{ borderRadius: 'var(--radius-md)' }}
        />
      </div>

      <Button
        type="primary"
        size="large"
        icon={<CheckCircleOutlined />}
        loading={isBooking}
        disabled={!selectedSlot}
        onClick={onConfirm}
        style={{
          borderRadius: 'var(--radius-md)',
          height: 44,
          fontWeight: 600,
          alignSelf: 'flex-start',
          paddingInline: 28,
        }}
      >
        Confirm Booking
      </Button>
    </div>
  );
}

export default AppointmentSummary;
