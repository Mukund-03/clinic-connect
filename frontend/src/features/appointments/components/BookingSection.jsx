import { Button, Typography } from 'antd';
import { CheckOutlined, LockOutlined } from '@ant-design/icons';
import { AppCard } from '../../../components/common';

const { Text } = Typography;

/**
 * BookingSection — shell for one step of the progressive booking page.
 *
 * status:
 *   'locked'   dimmed, non-interactive, waiting on an earlier selection
 *   'active'   expanded, children rendered
 *   'complete' collapsed to a one-line summary with a "Change" affordance
 */
export function BookingSection({
  index,
  title,
  subtitle,
  status = 'locked',
  summary,
  onChange,
  children,
}) {
  const isLocked = status === 'locked';
  const isComplete = status === 'complete';

  const indicatorStyles = {
    locked: {
      background: 'var(--color-border-light)',
      color: 'var(--color-text-tertiary)',
      border: '1px solid var(--color-border)',
    },
    active: {
      background: 'var(--color-primary)',
      color: 'var(--color-surface)',
      border: '1px solid var(--color-primary)',
    },
    complete: {
      background: 'var(--color-primary-light)',
      color: 'var(--color-primary)',
      border: '1px solid var(--color-primary)',
    },
  }[status];

  return (
    <AppCard
      padding="20px 24px"
      style={{
        opacity: isLocked ? 0.55 : 1,
        pointerEvents: isLocked ? 'none' : 'auto',
        borderColor: status === 'active' ? 'var(--color-primary)' : undefined,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        {/* Step indicator */}
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 'var(--radius-pill)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            fontWeight: 600,
            flexShrink: 0,
            ...indicatorStyles,
          }}
        >
          {isComplete ? <CheckOutlined style={{ fontSize: 12 }} /> : null}
          {isLocked ? <LockOutlined style={{ fontSize: 11 }} /> : null}
          {status === 'active' ? index : null}
        </div>

        {/* Title + collapsed summary */}
        <div style={{ flex: 1, minWidth: 180 }}>
          <h3
            style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              lineHeight: '22px',
            }}
          >
            {title}
          </h3>
          {isComplete && summary ? (
            <Text
              style={{
                display: 'block',
                marginTop: 2,
                fontSize: 13,
                fontWeight: 500,
                color: 'var(--color-primary)',
              }}
            >
              {summary}
            </Text>
          ) : (
            subtitle && (
              <Text type="secondary" style={{ fontSize: 13, lineHeight: '20px' }}>
                {subtitle}
              </Text>
            )
          )}
        </div>

        {isComplete && onChange && (
          <Button
            type="link"
            size="small"
            onClick={onChange}
            style={{ padding: 0, fontSize: 13, fontWeight: 500 }}
          >
            Change
          </Button>
        )}
      </div>

      {status === 'active' && <div style={{ marginTop: 16 }}>{children}</div>}
    </AppCard>
  );
}

export default BookingSection;
