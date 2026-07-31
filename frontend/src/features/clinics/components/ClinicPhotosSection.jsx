import { PictureOutlined } from '@ant-design/icons';
import { AppCard, SectionHeader, EmptyState } from '../../../components/common';

export function ClinicPhotosSection({ photos = [] }) {
  const hasPhotos = photos && photos.length > 0;

  return (
    <AppCard padding="24px">
      <SectionHeader
        title="Clinic Photos"
        description="Visual gallery of your clinic premises and facilities"
        divider
      />

      {hasPhotos ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: 16,
            marginTop: 20,
          }}
        >
          {photos.map((photo, idx) => (
            <div
              key={photo.id || idx}
              style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid var(--color-border-light)',
                aspectRatio: '4 / 3',
                background: 'var(--color-background)',
              }}
            >
              <img
                src={photo.url || photo}
                alt={`Clinic photo ${idx + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
      ) : (
        <div style={{ padding: '32px 0' }}>
          <EmptyState
            icon={<PictureOutlined style={{ fontSize: 36, color: 'var(--color-text-tertiary)' }} />}
            title="No Photos Available"
            description="No photo gallery has been uploaded for this clinic yet. Photos will appear here once photo management is enabled."
          />
        </div>
      )}
    </AppCard>
  );
}

export default ClinicPhotosSection;
