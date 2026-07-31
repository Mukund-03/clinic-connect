import { Typography, Tag, Button } from 'antd';
import { ShopOutlined, MedicineBoxOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { AppCard, UserAvatar } from '../../../components/common';

const { Text, Paragraph } = Typography;

export function DoctorCard({ doctor, onViewProfile }) {
  const { doctorId, name, specializations = [], clinics = [], startingConsultationFee } = doctor;

  return (
    <AppCard
      padding="0"
      hoverable
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Doctor Identity Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <UserAvatar user={name} size="lg" ring />
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {name?.startsWith('Dr.') ? name : `Dr. ${name}`}
            </h3>
            {startingConsultationFee != null && (
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--color-primary)',
                  display: 'inline-block',
                  marginTop: 2,
                }}
              >
                Starting from ₹{Number(startingConsultationFee).toLocaleString('en-IN')}
              </Text>
            )}
          </div>
        </div>

        {/* Specializations */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <MedicineBoxOutlined style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }} />
            <Text type="secondary" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Specialization
            </Text>
          </div>
          {specializations.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {specializations.map((spec, index) => (
                <Tag
                  key={index}
                  color="blue"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    margin: 0,
                    fontSize: 12,
                    border: 'none',
                    background: 'var(--color-primary-light)',
                    color: 'var(--color-primary)',
                    fontWeight: 500,
                  }}
                >
                  {spec}
                </Tag>
              ))}
            </div>
          ) : (
            <Text type="secondary" style={{ fontSize: 13 }}>General Physician</Text>
          )}
        </div>

        {/* Clinics */}
        <div style={{ marginTop: 'auto', paddingTop: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <ShopOutlined style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }} />
            <Text type="secondary" style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Practice Locations
            </Text>
          </div>
          <Paragraph
            ellipsis={{ rows: 2, tooltip: clinics.join(', ') }}
            style={{ margin: 0, fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 400 }}
          >
            {clinics.length > 0 ? clinics.join(' • ') : 'No clinics listed'}
          </Paragraph>
        </div>
      </div>

      {/* Pinned Bottom Action */}
      <div
        style={{
          padding: '12px 20px',
          borderTop: '1px solid var(--color-border-light)',
          background: 'var(--color-surface)',
          borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
        }}
      >
        <Button
          type="primary"
          block
          icon={<ArrowRightOutlined />}
          iconPosition="end"
          onClick={() => onViewProfile(doctorId)}
          style={{ borderRadius: 'var(--radius-md)', height: 38, fontWeight: 500 }}
        >
          View Profile
        </Button>
      </div>
    </AppCard>
  );
}

export default DoctorCard;
