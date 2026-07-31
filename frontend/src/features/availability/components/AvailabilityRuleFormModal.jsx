import { useEffect } from 'react';
import { Modal, Form, TimePicker, Button } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SaveOutlined, PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { availabilityRuleSchema } from '../validation/availability.schema';

export function AvailabilityRuleFormModal({
  open,
  rule,
  dayOfWeek,
  consultationTypeId,
  onClose,
  onSubmit,
  isSubmitting,
}) {
  const isEditing = Boolean(rule);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(availabilityRuleSchema),
    defaultValues: {
      consultationTypeId: consultationTypeId,
      dayOfWeek: dayOfWeek,
      startTime: '',
      endTime: '',
    },
  });

  useEffect(() => {
    if (open) {
      if (rule) {
        reset({
          consultationTypeId: rule.consultationTypeId,
          dayOfWeek: rule.dayOfWeek,
          startTime: rule.startTime, // Assuming HH:mm:ss
          endTime: rule.endTime,
        });
      } else {
        reset({
          consultationTypeId: consultationTypeId,
          dayOfWeek: dayOfWeek,
          startTime: '',
          endTime: '',
        });
      }
    }
  }, [open, rule, dayOfWeek, consultationTypeId, reset]);

  const handleFormSubmit = async (data) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <Modal
      open={open}
      title={isEditing ? `Edit Session for ${dayOfWeek}` : `Add Session for ${dayOfWeek}`}
      onCancel={onClose}
      footer={null}
      width={480}
      destroyOnClose
      centered
    >
      <Form
        layout="vertical"
        onFinish={handleSubmit(handleFormSubmit)}
        style={{ marginTop: 16 }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Form.Item
            label="Start Time"
            required
            validateStatus={errors.startTime ? 'error' : ''}
            help={errors.startTime?.message}
          >
            <Controller
              name="startTime"
              control={control}
              render={({ field }) => (
                <TimePicker
                  format="HH:mm"
                  minuteStep={15}
                  size="large"
                  style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
                  value={field.value ? dayjs(field.value, 'HH:mm:ss') : null}
                  onChange={(val) => {
                    field.onChange(val ? val.format('HH:mm:00') : '');
                  }}
                />
              )}
            />
          </Form.Item>

          <Form.Item
            label="End Time"
            required
            validateStatus={errors.endTime ? 'error' : ''}
            help={errors.endTime?.message}
          >
            <Controller
              name="endTime"
              control={control}
              render={({ field }) => (
                <TimePicker
                  format="HH:mm"
                  minuteStep={15}
                  size="large"
                  style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
                  value={field.value ? dayjs(field.value, 'HH:mm:ss') : null}
                  onChange={(val) => {
                    field.onChange(val ? val.format('HH:mm:00') : '');
                  }}
                />
              )}
            />
          </Form.Item>
        </div>

        {/* Actions */}
        <div
          style={{
            display: 'flex',
            justify: 'flex-end',
            gap: 12,
            marginTop: 24,
            paddingTop: 16,
            borderTop: '1px solid var(--color-border-light)',
          }}
        >
          <Button onClick={onClose} disabled={isSubmitting} style={{ borderRadius: 'var(--radius-md)' }}>
            Cancel
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={isSubmitting}
            icon={isEditing ? <SaveOutlined /> : <PlusOutlined />}
            style={{ borderRadius: 'var(--radius-md)' }}
          >
            {isEditing ? 'Save Changes' : 'Add Session'}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default AvailabilityRuleFormModal;
