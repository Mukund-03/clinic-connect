import { useEffect } from 'react';
import { Modal, Form, DatePicker, Select, Input, Button } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SaveOutlined, PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { availabilityExceptionSchema } from '../validation/availability.schema';

const { RangePicker } = DatePicker;
const { TextArea } = Input;

export function AvailabilityExceptionFormModal({
  open,
  exception,
  consultationTypeId,
  onClose,
  onSubmit,
  isSubmitting,
}) {
  const isEditing = Boolean(exception);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(availabilityExceptionSchema),
    defaultValues: {
      consultationTypeId: consultationTypeId,
      type: 'UNAVAILABLE',
      startDateTime: '',
      endDateTime: '',
      reason: '',
    },
  });

  useEffect(() => {
    if (open) {
      if (exception) {
        reset({
          consultationTypeId: exception.consultationTypeId,
          type: exception.type,
          startDateTime: exception.startDateTime,
          endDateTime: exception.endDateTime,
          reason: exception.reason ?? '',
        });
      } else {
        reset({
          consultationTypeId: consultationTypeId,
          type: 'UNAVAILABLE',
          startDateTime: '',
          endDateTime: '',
          reason: '',
        });
      }
    }
  }, [open, exception, consultationTypeId, reset]);

  const handleFormSubmit = async (data) => {
    await onSubmit({
      ...data,
      reason: data.reason ? data.reason.trim() : null,
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      title={isEditing ? 'Edit Exception' : 'Add Exception'}
      onCancel={onClose}
      footer={null}
      width={520}
      destroyOnClose
      centered
    >
      <Form
        layout="vertical"
        onFinish={handleSubmit(handleFormSubmit)}
        style={{ marginTop: 16 }}
      >
        <Form.Item
          label="Date & Time Range"
          required
          validateStatus={errors.startDateTime || errors.endDateTime ? 'error' : ''}
          help={errors.endDateTime?.message || errors.startDateTime?.message}
        >
          <Controller
            name="startDateTime"
            control={control}
            render={({ field: startField }) => (
              <Controller
                name="endDateTime"
                control={control}
                render={({ field: endField }) => (
                  <RangePicker
                    showTime={{ format: 'HH:mm' }}
                    format="YYYY-MM-DD HH:mm"
                    size="large"
                    style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
                    value={
                      startField.value && endField.value
                        ? [dayjs(startField.value), dayjs(endField.value)]
                        : null
                    }
                    onChange={(dates) => {
                      if (dates && dates.length === 2) {
                        // The backend expects ISO string or similar. LocalDateTime standard formatting without Z
                        startField.onChange(dates[0].format('YYYY-MM-DDTHH:mm:00'));
                        endField.onChange(dates[1].format('YYYY-MM-DDTHH:mm:00'));
                      } else {
                        startField.onChange('');
                        endField.onChange('');
                      }
                    }}
                  />
                )}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label="Exception Type"
          required
          validateStatus={errors.type ? 'error' : ''}
          help={errors.type?.message}
        >
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <Select {...field} size="large" style={{ borderRadius: 'var(--radius-md)' }}>
                <Select.Option value="UNAVAILABLE">Unavailable (Block Calendar)</Select.Option>
                <Select.Option value="AVAILABLE">Available (Extra Hours)</Select.Option>
              </Select>
            )}
          />
        </Form.Item>

        <Form.Item
          label="Reason (Optional)"
          validateStatus={errors.reason ? 'error' : ''}
          help={errors.reason?.message}
        >
          <Controller
            name="reason"
            control={control}
            render={({ field }) => (
              <TextArea
                {...field}
                rows={3}
                maxLength={2000}
                showCount
                placeholder="e.g. Public Holiday, Emergency Leave"
                style={{ borderRadius: 'var(--radius-md)' }}
              />
            )}
          />
        </Form.Item>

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
            {isEditing ? 'Save Changes' : 'Add Exception'}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default AvailabilityExceptionFormModal;
