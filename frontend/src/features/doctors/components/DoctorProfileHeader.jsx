import { Typography, Tag } from 'antd';
import { MedicineBoxOutlined, ReadOutlined } from '@ant-design/icons';
import { AppCard, UserAvatar } from '../../../components/common';

const { Text } = Typography;

export function DoctorProfileHeader({ name, qualifications = [], specializations = [] }) {
  const formattedName = name?.startsWith('Dr.') ? name : `Dr. ${name}`;

  return (
    <AppCard style={{ marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
        <UserAvatar user={name} size="2xl" ring />
        <div style={{ flex: 1, minWidth: 260 }}>
          <h1
            style={{
              margin: 0,
              fontSize: 24,
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              lineHeight: 1.2,
            }}
          >
            {formattedName}
          </h1>

          {/* Qualifications */}
          {qualifications.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
              <ReadOutlined style={{ color: 'var(--color-text-tertiary)', fontSize: 15 }} />
              <Text style={{ fontSize: 14, color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                {qualifications.join(' • ')}
              </Text>
            </div>
          )}

          {/* Specializations */}
          {specializations.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
              <MedicineBoxOutlined style={{ color: 'var(--color-primary)', fontSize: 15 }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {specializations.map((spec, index) => (
                  <Tag
                    key={index}
                    color="blue"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      margin: 0,
                      fontSize: 12,
                      fontWeight: 500,
                      background: 'var(--color-primary-light)',
                      color: 'var(--color-primary)',
                      border: 'none',
                      padding: '2px 8px',
                    }}
                  >
                    {spec}
                  </Tag>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </AppCard>
  );
}

export default DoctorProfileHeader;
