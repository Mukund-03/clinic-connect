import { ClockCircleOutlined, ExperimentOutlined } from '@ant-design/icons';
import { AppCard, EmptyState } from '../../../components/common';

export function ConsultationTypeSelector({
  consultationTypes = [],
  selectedConsultationTypeId,
  onSelect,
}) {
  if (consultationTypes.length === 0) {
    return (
      <EmptyState
        icon={<ExperimentOutlined />}
        title="No consultation types"
        description="This clinic has no consultation types configured, so it cannot be booked yet."
      />
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 12,
      }}
    >
      {consultationTypes.map((type) => {
        const isSelected = type.id === selectedConsultationTypeId;

        return (
          <AppCard
            key={type.id}
            padding="16px"
            hoverable
            onClick={() => onSelect(type.id)}
            style={{
              borderColor: isSelected ? 'var(--color-primary)' : undefined,
              background: isSelected ? 'var(--color-primary-light)' : undefined,
              height: '100%',
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 14,
                fontWeight: 600,
                color: 'var(--color-text-primary)',
              }}
            >
              {type.name}
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-primary)' }}>
                ₹{Number(type.consultationFee).toLocaleString('en-IN')}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                marginTop: 8,
                fontSize: 12,
                color: 'var(--color-text-secondary)',
              }}
            >
              <ClockCircleOutlined style={{ color: 'var(--color-primary)' }} />
              <span>{type.slotDurationMinutes} min consultation</span>
            </div>
          </AppCard>
        );
      })}
    </div>
  );
}

export default ConsultationTypeSelector;
