export function ProfileFieldItem({ label, value, icon, fullWidth = false }) {
  return (
    <div style={{ flex: fullWidth ? '1 1 100%' : '1 1 220px', minWidth: 200 }}>
      <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text-tertiary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
        {icon && <span style={{ fontSize: 13 }}>{icon}</span>}
        <span>{label}</span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-text-primary)', wordBreak: 'break-word', minHeight: 22 }}>
        {value || <span style={{ color: 'var(--color-text-tertiary)', fontStyle: 'italic', fontWeight: 400 }}>Not provided</span>}
      </div>
    </div>
  );
}

export default ProfileFieldItem;
