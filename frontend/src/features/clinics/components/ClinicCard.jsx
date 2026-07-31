import { Button } from 'antd';
import {
  ShopOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  RightOutlined,
  CompassOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { AppCard } from '../../../components/common';
import { useClinicDetail } from '../hooks/useClinics';

export function ClinicCard({ clinicSummary }) {
  const navigate = useNavigate();
  const clinicId = clinicSummary.id;

  // Fetch full clinic detail for the card
  const { clinic, isLoading } = useClinicDetail(clinicId);

  const displayClinic = clinic || clinicSummary;

  const addressString = [
    displayClinic.addressLine1,
    displayClinic.addressLine2,
    displayClinic.city,
    displayClinic.state,
    displayClinic.pincode ? `PIN: ${displayClinic.pincode}` : null,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <AppCard
      hoverable
      padding="24px"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justify: 'space-between',
        height: '100%',
        minHeight: 240,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Accent top border */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: 'linear-gradient(90deg, var(--color-primary), #60A5FA)',
        }}
      />

      {/* Main Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
        {/* Header: Icon + Name */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 'var(--radius-lg)',
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              fontSize: 20,
              flexShrink: 0,
            }}
          >
            <ShopOutlined />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <h3
              style={{
                margin: 0,
                fontSize: 18,
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                lineHeight: '24px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
              title={displayClinic.name}
            >
              {displayClinic.name}
            </h3>
            {displayClinic.city && (
              <span
                style={{
                  fontSize: 13,
                  color: 'var(--color-text-tertiary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  marginTop: 2,
                }}
              >
                <EnvironmentOutlined style={{ fontSize: 12 }} />
                {displayClinic.city}, {displayClinic.state}
              </span>
            )}
          </div>
        </div>

        {/* Address & Phone */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
          {addressString ? (
            <div
              style={{
                fontSize: 13,
                color: 'var(--color-text-secondary)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8,
                lineHeight: '18px',
              }}
            >
              <EnvironmentOutlined
                style={{
                  fontSize: 14,
                  marginTop: 2,
                  color: 'var(--color-primary)',
                  flexShrink: 0,
                }}
              />
              <span>{addressString}</span>
            </div>
          ) : (
            isLoading && (
              <span style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }}>
                Loading clinic address...
              </span>
            )
          )}

          {displayClinic.phone && (
            <div
              style={{
                fontSize: 13,
                color: 'var(--color-text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <PhoneOutlined
                style={{
                  fontSize: 13,
                  color: 'var(--color-primary)',
                  flexShrink: 0,
                }}
              />
              <span>{displayClinic.phone}</span>
            </div>
          )}

          <p
            style={{
              margin: '8px 0 0',
              fontSize: 13,
              color: 'var(--color-text-secondary)',
              lineHeight: '18px',
              height: 36,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {displayClinic.description || ''}
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justify: 'flex-end',
          marginTop: 20,
          paddingTop: 14,
          borderTop: '1px solid var(--color-border-light)',
          gap: 8,
        }}
      >


        <Button
          type="primary"
          size="small"
          onClick={() => navigate(`/doctor/clinics/${clinicId}`)}
          style={{
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          Manage
          <RightOutlined style={{ fontSize: 10 }} />
        </Button>
      </div>
    </AppCard>
  );
}

export default ClinicCard;
