import { useState } from 'react';
import { Button, Popconfirm, Typography, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, CalendarOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { AppCard } from '../../../components/common';
import AvailabilityExceptionFormModal from './AvailabilityExceptionFormModal';
import { useDeleteAvailabilityException, useCreateAvailabilityException, useUpdateAvailabilityException } from '../hooks/useAvailabilityExceptions';
import dayjs from 'dayjs';

const { Text, Paragraph } = Typography;

const formatDateTime = (dateTimeStr) => {
  if (!dateTimeStr) return '';
  return dayjs(dateTimeStr).format('MMM D, YYYY · hh:mm A');
};

export function AvailabilityExceptionsEditor({ exceptions, clinicId, consultationTypeId }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingException, setEditingException] = useState(null);

  const createExceptionMutation = useCreateAvailabilityException();
  const updateExceptionMutation = useUpdateAvailabilityException();
  const deleteExceptionMutation = useDeleteAvailabilityException();

  const handleOpenAdd = () => {
    setEditingException(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (exception) => {
    setEditingException(exception);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingException(null);
  };

  const handleSubmit = async (payload) => {
    if (editingException) {
      await updateExceptionMutation.mutateAsync({
        exceptionId: editingException.id,
        clinicId,
        payload,
      });
    } else {
      await createExceptionMutation.mutateAsync({
        clinicId,
        payload,
      });
    }
  };

  const handleDelete = async (exceptionId) => {
    await deleteExceptionMutation.mutateAsync({ exceptionId, clinicId });
  };

  const isSubmitting = createExceptionMutation.isPending || updateExceptionMutation.isPending;

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 600, margin: 0, color: 'var(--color-text-primary)' }}>Availability Exceptions</h2>
          <p style={{ margin: '4px 0 0 0', color: 'var(--color-text-secondary)', fontSize: 14 }}>
            Manage specific date overrides, holidays, or extra working hours.
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleOpenAdd}
          style={{ borderRadius: 'var(--radius-md)' }}
        >
          Add Exception
        </Button>
      </div>

      {exceptions.length === 0 ? (
        <AppCard padding="40px" style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--color-text-tertiary)', marginBottom: 16 }}>
            <CalendarOutlined style={{ fontSize: 32 }} />
          </div>
          <Text style={{ fontSize: 16, fontWeight: 500, color: 'var(--color-text-primary)', display: 'block', marginBottom: 8 }}>
            No exceptions configured
          </Text>
          <Text style={{ color: 'var(--color-text-secondary)' }}>
            Add exceptions to override your standard weekly availability for specific dates.
          </Text>
        </AppCard>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
          {exceptions.map((exception) => (
            <AppCard key={exception.id} padding="0" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '20px', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <Tag color={exception.type === 'UNAVAILABLE' ? 'error' : 'success'} style={{ borderRadius: 'var(--radius-sm)', margin: 0 }}>
                    {exception.type === 'UNAVAILABLE' ? 'Block Calendar' : 'Extra Hours'}
                  </Tag>
                </div>
                
                <div style={{ marginBottom: 12 }}>
                  <Text type="secondary" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Start</Text>
                  <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--color-text-primary)' }}>
                    {formatDateTime(exception.startDateTime)}
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <Text type="secondary" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>End</Text>
                  <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--color-text-primary)' }}>
                    {formatDateTime(exception.endDateTime)}
                  </div>
                </div>

                {exception.reason && (
                  <div style={{ display: 'flex', gap: 8, padding: '12px', background: 'var(--color-background-light)', borderRadius: 'var(--radius-md)' }}>
                    <InfoCircleOutlined style={{ color: 'var(--color-text-secondary)', marginTop: 3 }} />
                    <Paragraph
                      ellipsis={{ rows: 2, tooltip: exception.reason }}
                      style={{ margin: 0, fontSize: 14, color: 'var(--color-text-secondary)' }}
                    >
                      {exception.reason}
                    </Paragraph>
                  </div>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  borderTop: '1px solid var(--color-border-light)',
                  background: 'var(--color-surface)',
                  borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
                }}
              >
                <Button
                  type="text"
                  icon={<EditOutlined />}
                  onClick={() => handleOpenEdit(exception)}
                  style={{ flex: 1, borderRadius: '0 0 0 var(--radius-lg)', height: 44, color: 'var(--color-text-secondary)' }}
                >
                  Edit
                </Button>
                <div style={{ width: 1, background: 'var(--color-border-light)' }} />
                <Popconfirm
                  title="Delete exception"
                  description="Are you sure you want to delete this exception?"
                  onConfirm={() => handleDelete(exception.id)}
                  okText="Yes, delete"
                  cancelText="Cancel"
                  okButtonProps={{ danger: true, loading: deleteExceptionMutation.isPending && deleteExceptionMutation.variables?.exceptionId === exception.id }}
                >
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    style={{ flex: 1, borderRadius: '0 0 var(--radius-lg) 0', height: 44 }}
                  >
                    Delete
                  </Button>
                </Popconfirm>
              </div>
            </AppCard>
          ))}
        </div>
      )}

      <AvailabilityExceptionFormModal
        open={modalOpen}
        exception={editingException}
        consultationTypeId={consultationTypeId}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </>
  );
}

export default AvailabilityExceptionsEditor;
