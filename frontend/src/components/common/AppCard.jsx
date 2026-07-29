import { useState } from 'react';

/**
 * AppCard — Base card component consumed by all feature cards.
 * Consistent elevation, border-radius, and hover behavior.
 * Never style cards directly — use AppCard or its variants.
 */
export function AppCard({
  children,
  padding = '20px',
  hoverable = false,
  onClick,
  className = '',
  style = {},
}) {
  const [hovered, setHovered] = useState(false);

  const cardStyle = {
    background: 'var(--color-surface)',
    borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--color-card-border, var(--color-border))',
    boxShadow: hovered && hoverable ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
    padding,
    transition: 'box-shadow var(--motion-normal) var(--ease-standard), border-color var(--motion-normal) var(--ease-standard), transform var(--motion-normal) var(--ease-standard)',
    transform: hovered && hoverable ? 'translateY(-1px)' : 'translateY(0)',
    cursor: onClick || hoverable ? 'pointer' : 'default',
    ...style,
  };

  return (
    <div
      className={className}
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export default AppCard;
