import { Typography } from 'antd';
import { ShopOutlined } from '@ant-design/icons';
import { AppCard, EmptyState } from '../../../components/common';

const { Text } = Typography;

export function ClinicSelector({ clinics = [], selectedClinicId, onSelect }) {
  if (clinics.length === 0) {
    return (
      <EmptyState
        icon={<ShopOutlined />}
        title="No clinics available"
        description="This doctor has not listed any practice locations yet."
      />
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 12,
      }}
    >
      {clinics.map((clinic) => {
        const isSelected = clinic.clinicId === selectedClinicId;

        return (
          <AppCard
            key={clinic.clinicId}
            padding="16px"
            hoverable
            onClick={() => onSelect(clinic.clinicId)}
            style={{
              borderColor: isSelected ? 'var(--color-primary)' : undefined,
              background: isSelected ? 'var(--color-primary-light)' : undefined,
              height: '100%',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 'var(--radius-md)',
                  background: isSelected ? 'var(--color-surface)' : 'var(--color-primary-light)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 15,
                  flexShrink: 0,
                }}
              >
                <ShopOutlined />
              </div>
              <div style={{ minWidth: 0 }}>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14,
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {clinic.clinicName}
                </p>
                {clinic.address && (
                  <Text
                    type="secondary"
                    style={{ fontSize: 12, lineHeight: 1.5, display: 'block', marginTop: 2 }}
                  >
                    {clinic.address}
                  </Text>
                )}
              </div>
            </div>
          </AppCard>
        );
      })}
    </div>
  );
}

export default ClinicSelector;
