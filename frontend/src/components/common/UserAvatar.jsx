/**
 * UserAvatar — Avatar with initials fallback, size variants, and optional ring.
 * Wraps Ant Design Avatar with consistent ClinicConnect styling.
 */
import { Avatar } from 'antd';

const sizes = {
  xs:  24,
  sm:  32,
  md:  40,
  lg:  48,
  xl:  64,
  '2xl': 80,
};

/** Generates initials from a user object or name string */
export function getInitials(user) {
  if (!user) return '?';
  if (typeof user === 'string') {
    const parts = user.trim().split(' ');
    return (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '');
  }
  const first = user.firstName?.[0] ?? '';
  const last  = user.lastName?.[0]  ?? '';
  return (first + last).toUpperCase() || '?';
}

export function UserAvatar({ user, size = 'md', src, ring = false, style = {} }) {
  const px    = typeof size === 'number' ? size : (sizes[size] ?? sizes.md);
  const fontSize = Math.round(px * 0.38);
  const initials = getInitials(user);
  const imgSrc = src ?? user?.profilePictureUrl;

  return (
    <Avatar
      src={imgSrc}
      size={px}
      style={{
        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%)',
        color: 'var(--color-surface)',
        fontWeight: 600,
        fontSize,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: ring ? '0 0 0 2px var(--color-surface), 0 0 0 4px var(--color-primary-medium)' : undefined,
        cursor: 'default',
        ...style,
      }}
    >
      {!imgSrc && initials}
    </Avatar>
  );
}

export default UserAvatar;
