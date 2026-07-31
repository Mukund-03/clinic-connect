import { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Button } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SaveOutlined, PlusOutlined } from '@ant-design/icons';
import { consultationTypeSchema } from '../validation/consultationType.schema';

export function ConsultationTypeFormModal({
  open,
  consultationType,
  onClose,
  onSubmit,
  isSubmitting,
}) {
  const isEditing = Boolean(consultationType);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(consultationTypeSchema),
    defaultValues: {
      name: '',
      fee: 500,
      slotDurationMinutes: 15,
      description: '',
    },
  });

  useEffect(() => {
    if (open) {
      if (consultationType) {
        reset({
          name: consultationType.name ?? '',
          fee: consultationType.fee != null ? Number(consultationType.fee) : 0,
          slotDurationMinutes:
            consultationType.slotDurationMinutes != null
              ? Number(consultationType.slotDurationMinutes)
              : 15,
          description: consultationType.description ?? '',
        });
      } else {
        reset({
          name: '',
          fee: 500,
          slotDurationMinutes: 15,
          description: '',
        });
      }
    }
  }, [open, consultationType, reset]);

  const handleFormSubmit = async (data) => {
    const cleanedData = {
      name: data.name.trim(),
      fee: Number(data.fee),
      slotDurationMinutes: Number(data.slotDurationMinutes),
      description: data.description ? data.description.trim() : null,
    };
    await onSubmit(cleanedData);
    onClose();
  };

  return (
    <Modal
      open={open}
      title={isEditing ? 'Edit Consultation Type' : 'Add Consultation Type'}
      onCancel={onClose}
      footer={null}
      width={560}
      destroyOnClose
      centered
    >
      <Form
        layout="vertical"
        onFinish={handleSubmit(handleFormSubmit)}
        style={{ marginTop: 16 }}
      >
        {/* Name */}
        <Form.Item
          label="Consultation Name"
          required
          validateStatus={errors.name ? 'error' : ''}
          help={errors.name?.message}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="e.g. General Consultation, Follow-up Visit, Video Call"
                size="large"
                style={{ borderRadius: 'var(--radius-md)' }}
              />
            )}
          />
        </Form.Item>

        {/* Grid for Fee & Slot Duration */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Form.Item
            label="Fee (₹)"
            required
            validateStatus={errors.fee ? 'error' : ''}
            help={errors.fee?.message}
          >
            <Controller
              name="fee"
              control={control}
              render={({ field }) => (
                <InputNumber
                  {...field}
                  min={0}
                  step={50}
                  prefix="₹"
                  placeholder="e.g. 500"
                  size="large"
                  style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
                  onChange={(val) => field.onChange(val)}
                />
              )}
            />
          </Form.Item>

          <Form.Item
            label="Duration (Minutes)"
            required
            validateStatus={errors.slotDurationMinutes ? 'error' : ''}
            help={errors.slotDurationMinutes?.message}
          >
            <Controller
              name="slotDurationMinutes"
              control={control}
              render={({ field }) => (
                <InputNumber
                  {...field}
                  min={1}
                  step={5}
                  placeholder="e.g. 15 or 30"
                  size="large"
                  style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
                  onChange={(val) => field.onChange(val)}
                />
              )}
            />
          </Form.Item>
        </div>

        {/* Description */}
        <Form.Item
          label="Description (Optional)"
          validateStatus={errors.description ? 'error' : ''}
          help={errors.description?.message}
        >
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <Input.TextArea
                {...field}
                value={field.value ?? ''}
                rows={3}
                maxLength={2000}
                showCount
                placeholder="Describe what is included in this consultation type..."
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
            {isEditing ? 'Save Changes' : 'Add Consultation Type'}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default ConsultationTypeFormModal;
