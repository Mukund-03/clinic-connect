import { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Button } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SaveOutlined, PlusOutlined } from '@ant-design/icons';
import { clinicSchema } from '../validation/clinic.schema';

export function ClinicFormModal({ open, clinic, onClose, onSubmit, isSubmitting }) {
  const isEditing = Boolean(clinic);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(clinicSchema),
    defaultValues: {
      name: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      phone: '',
      latitude: null,
      longitude: null,
      description: '',
    },
  });

  useEffect(() => {
    if (open) {
      if (clinic) {
        reset({
          name: clinic.name ?? '',
          addressLine1: clinic.addressLine1 ?? '',
          addressLine2: clinic.addressLine2 ?? '',
          city: clinic.city ?? '',
          state: clinic.state ?? '',
          pincode: clinic.pincode ?? '',
          phone: clinic.phone ?? '',
          latitude: clinic.latitude ?? null,
          longitude: clinic.longitude ?? null,
          description: clinic.description ?? '',
        });
      } else {
        reset({
          name: '',
          addressLine1: '',
          addressLine2: '',
          city: '',
          state: '',
          pincode: '',
          phone: '',
          latitude: null,
          longitude: null,
          description: '',
        });
      }
    }
  }, [open, clinic, reset]);

  const handleFormSubmit = async (data) => {
    // Clean up empty optional strings to null or clean payload
    const cleanedData = {
      ...data,
      addressLine2: data.addressLine2 ? data.addressLine2.trim() : null,
      description: data.description ? data.description.trim() : null,
      phone: data.phone ? data.phone.trim() : '',
      latitude: data.latitude != null && !isNaN(data.latitude) ? Number(data.latitude) : null,
      longitude: data.longitude != null && !isNaN(data.longitude) ? Number(data.longitude) : null,
    };
    await onSubmit(cleanedData);
    onClose();
  };

  return (
    <Modal
      open={open}
      title={isEditing ? 'Edit Clinic' : 'Add New Clinic'}
      onCancel={onClose}
      footer={null}
      width={680}
      destroyOnClose
      centered
    >
      <Form
        layout="vertical"
        onFinish={handleSubmit(handleFormSubmit)}
        style={{ marginTop: 16 }}
      >
        {/* Clinic Name */}
        <Form.Item
          label="Clinic Name"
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
                placeholder="e.g. City Health Clinic"
                size="large"
                style={{ borderRadius: 'var(--radius-md)' }}
              />
            )}
          />
        </Form.Item>

        {/* Address Line 1 */}
        <Form.Item
          label="Address Line 1"
          required
          validateStatus={errors.addressLine1 ? 'error' : ''}
          help={errors.addressLine1?.message}
        >
          <Controller
            name="addressLine1"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Building No, Street, Landmark"
                size="large"
                style={{ borderRadius: 'var(--radius-md)' }}
              />
            )}
          />
        </Form.Item>

        {/* Address Line 2 */}
        <Form.Item
          label="Address Line 2 (Optional)"
          validateStatus={errors.addressLine2 ? 'error' : ''}
          help={errors.addressLine2?.message}
        >
          <Controller
            name="addressLine2"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                value={field.value ?? ''}
                placeholder="Suite, Suite/Floor, Area"
                size="large"
                style={{ borderRadius: 'var(--radius-md)' }}
              />
            )}
          />
        </Form.Item>

        {/* Grid for City, State, Pincode */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          <Form.Item
            label="City"
            required
            validateStatus={errors.city ? 'error' : ''}
            help={errors.city?.message}
          >
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="e.g. Mumbai"
                  size="large"
                  style={{ borderRadius: 'var(--radius-md)' }}
                />
              )}
            />
          </Form.Item>

          <Form.Item
            label="State"
            required
            validateStatus={errors.state ? 'error' : ''}
            help={errors.state?.message}
          >
            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="e.g. Maharashtra"
                  size="large"
                  style={{ borderRadius: 'var(--radius-md)' }}
                />
              )}
            />
          </Form.Item>

          <Form.Item
            label="Pincode"
            required
            validateStatus={errors.pincode ? 'error' : ''}
            help={errors.pincode?.message}
          >
            <Controller
              name="pincode"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="e.g. 400001"
                  size="large"
                  style={{ borderRadius: 'var(--radius-md)' }}
                  maxLength={6}
                />
              )}
            />
          </Form.Item>
        </div>

        {/* Contact Phone Number */}
        <Form.Item
          label="Contact Number"
          required
          validateStatus={errors.phone ? 'error' : ''}
          help={errors.phone?.message}
        >
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                value={field.value ?? ''}
                placeholder="e.g. 9876543210 or +91 9876543210"
                size="large"
                style={{ borderRadius: 'var(--radius-md)' }}
              />
            )}
          />
        </Form.Item>

        {/* Grid for Geo Coordinates (Latitude & Longitude) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Form.Item
            label="Latitude (Optional)"
            validateStatus={errors.latitude ? 'error' : ''}
            help={errors.latitude?.message}
          >
            <Controller
              name="latitude"
              control={control}
              render={({ field }) => (
                <InputNumber
                  {...field}
                  value={field.value}
                  step="0.000001"
                  min={-90}
                  max={90}
                  placeholder="e.g. 19.076000"
                  size="large"
                  style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
                  onChange={(val) => field.onChange(val)}
                />
              )}
            />
          </Form.Item>

          <Form.Item
            label="Longitude (Optional)"
            validateStatus={errors.longitude ? 'error' : ''}
            help={errors.longitude?.message}
          >
            <Controller
              name="longitude"
              control={control}
              render={({ field }) => (
                <InputNumber
                  {...field}
                  value={field.value}
                  step="0.000001"
                  min={-180}
                  max={180}
                  placeholder="e.g. 72.877700"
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
                placeholder="Brief summary of facilities, directions, or working notes..."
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
            {isEditing ? 'Save Changes' : 'Create Clinic'}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default ClinicFormModal;
