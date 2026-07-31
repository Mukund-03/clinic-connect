import { Button, Popconfirm, Tag } from 'antd';
import {
  ClockCircleOutlined,
  EditOutlined,
  DeleteOutlined,
  DollarOutlined,
} from '@ant-design/icons';
import { AppCard } from '../../../components/common';

export function ConsultationTypeCard({ item, onEdit, onDelete, isDeleting }) {
  const formattedFee =
    item.fee != null ? `₹${Number(item.fee).toLocaleString('en-IN')}` : 'Free';

  return (
    <AppCard
      padding="20px"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justify: 'space-between',
        height: 220,
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
      }}
    >
      <div>
        {/* Header: Name + Fee */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justify: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <h4
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 600,
                color: 'var(--color-text-primary)',
              }}
            >
              {item.name}
            </h4>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                marginTop: 6,
              }}
            >
              <Tag
                color="blue"
                icon={<ClockCircleOutlined />}
                style={{
                  borderRadius: 'var(--radius-pill)',
                  padding: '2px 10px',
                  fontWeight: 500,
                  fontSize: 12,
                }}
              >
                {item.slotDurationMinutes} mins
              </Tag>
            </div>
          </div>

          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: 'var(--color-primary)',
              whiteSpace: 'nowrap',
              background: 'var(--color-primary-light)',
              padding: '4px 12px',
              borderRadius: 'var(--radius-pill)',
            }}
          >
            {formattedFee}
          </div>
        </div>

        {/* Description */}
        <p
          style={{
            margin: '12px 0 0',
            fontSize: 13,
            color: 'var(--color-text-secondary)',
            lineHeight: '20px',
            height: 40,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {item.description || ''}
        </p>
      </div>

      {/* Action buttons */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justify: 'flex-end',
          gap: 8,
          marginTop: 16,
          paddingTop: 12,
          borderTop: '1px solid var(--color-border-light)',
        }}
      >
        <Button
          type="text"
          size="small"
          icon={<EditOutlined />}
          onClick={() => onEdit(item)}
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Edit
        </Button>

        <Popconfirm
          title="Delete Consultation Type"
          description="Are you sure you want to delete this consultation type?"
          onConfirm={() => onDelete(item.id)}
          okText="Yes, Delete"
          cancelText="Cancel"
          okButtonProps={{ danger: true, loading: isDeleting }}
        >
          <Button type="text" danger size="small" icon={<DeleteOutlined />}>
            Delete
          </Button>
        </Popconfirm>
      </div>
    </AppCard>
  );
}

export default ConsultationTypeCard;
