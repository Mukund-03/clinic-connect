import { Button, Popconfirm } from 'antd';
import {
  EditOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  CompassOutlined,
  FileTextOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { AppCard, SectionHeader } from '../../../components/common';

function InfoFieldItem({ icon, label, value }) {
  if (!value) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: '1 1 200px' }}>
      <span
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: 'var(--color-text-tertiary)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        {icon}
        {label}
      </span>
      <span
        style={{
          fontSize: 14,
          fontWeight: 500,
          color: 'var(--color-text-primary)',
          lineHeight: '20px',
        }}
      >
        {value}
      </span>
    </div>
  );
}

export function ClinicInfoSection({ clinic, onEdit, onDelete, isDeleting }) {
  const addressString = [
    clinic.addressLine1,
    clinic.addressLine2,
    clinic.city,
    clinic.state,
    clinic.pincode ? `PIN: ${clinic.pincode}` : null,
  ]
    .filter(Boolean)
    .join(', ');

  const hasCoords = clinic.latitude != null || clinic.longitude != null;

  return (
    <AppCard padding="24px">
      <SectionHeader
        title="Clinic Information"
        description="Core details and contact information for this practice location"
        divider
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Button
              type="default"
              icon={<EditOutlined />}
              onClick={() => onEdit(clinic)}
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              Edit Info
            </Button>
            <Popconfirm
              title="Delete Clinic"
              description="Are you sure you want to delete this clinic? This action cannot be undone."
              onConfirm={onDelete}
              okText="Yes, Delete"
              cancelText="Cancel"
              okButtonProps={{ danger: true, loading: isDeleting }}
            >
              <Button
                type="primary"
                danger
                icon={<DeleteOutlined />}
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                Delete Clinic
              </Button>
            </Popconfirm>
          </div>
        }
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 24,
          marginTop: 20,
        }}
      >
        <InfoFieldItem
          icon={<EnvironmentOutlined style={{ color: 'var(--color-primary)' }} />}
          label="Full Address"
          value={addressString}
        />

        <InfoFieldItem
          icon={<PhoneOutlined style={{ color: 'var(--color-primary)' }} />}
          label="Contact Number"
          value={clinic.phone}
        />

        {hasCoords && (
          <InfoFieldItem
            icon={<CompassOutlined style={{ color: 'var(--color-primary)' }} />}
            label="Geographic Coordinates"
            value={`${clinic.latitude ?? 'N/A'}, ${clinic.longitude ?? 'N/A'}`}
          />
        )}
      </div>

      {clinic.description && (
        <div
          style={{
            marginTop: 20,
            paddingTop: 16,
            borderTop: '1px solid var(--color-border-light)',
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--color-text-tertiary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              marginBottom: 6,
            }}
          >
            <FileTextOutlined style={{ color: 'var(--color-primary)' }} />
            Description
          </span>
          <p
            style={{
              margin: 0,
              fontSize: 14,
              color: 'var(--color-text-secondary)',
              lineHeight: '22px',
            }}
          >
            {clinic.description}
          </p>
        </div>
      )}
    </AppCard>
  );
}

export default ClinicInfoSection;
