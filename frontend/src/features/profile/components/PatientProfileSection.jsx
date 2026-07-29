import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input, DatePicker, Select, Button, Form } from 'antd';
import { SaveOutlined, CloseOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { AppCard, SectionHeader } from '../../../components/common';
import ProfileFieldItem from './ProfileFieldItem';
import { patientProfileSchema } from '../validation/patientProfile.schema';

export function PatientProfileSection({ profile, isEditing, onSave, onCancel, isSaving }) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(patientProfileSchema),
    defaultValues: {
      firstName: profile?.firstName ?? '',
      lastName: profile?.lastName ?? '',
      phone: profile?.phone ?? '',
      dateOfBirth: profile?.dateOfBirth ?? null,
      gender: profile?.gender ?? undefined,
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        firstName: profile.firstName ?? '',
        lastName: profile.lastName ?? '',
        phone: profile.phone ?? '',
        dateOfBirth: profile.dateOfBirth ?? null,
        gender: profile.gender ?? undefined,
      });
    }
  }, [profile, reset, isEditing]);

  const handleFormSubmit = async (data) => {
    await onSave(data);
  };

  const handleCancelClick = () => {
    reset();
    onCancel();
  };

  return (
    <AppCard padding="24px">
      <SectionHeader
        title="Personal Information"
        description="Your personal and contact details"
        divider
      />

      {!isEditing ? (
        /* ── View Mode ───────────────────────────────── */
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 16 }}>
          <ProfileFieldItem label="First Name" value={profile?.firstName} />
          <ProfileFieldItem label="Last Name" value={profile?.lastName} />
          <ProfileFieldItem label="Phone Number" value={profile?.phone} />
          <ProfileFieldItem label="Email Address" value={profile?.email} />
          <ProfileFieldItem
            label="Date of Birth"
            value={profile?.dateOfBirth ? dayjs(profile.dateOfBirth).format('DD MMM YYYY') : null}
          />
          <ProfileFieldItem
            label="Gender"
            value={
              profile?.gender
                ? profile.gender.charAt(0) + profile.gender.slice(1).toLowerCase()
                : null
            }
          />
        </div>
      ) : (
        /* ── Edit Mode ───────────────────────────────── */
        <Form layout="vertical" onFinish={handleSubmit(handleFormSubmit)} style={{ marginTop: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {/* First Name */}
            <Form.Item
              label="First Name"
              required
              validateStatus={errors.firstName ? 'error' : ''}
              help={errors.firstName?.message}
            >
              <Controller
                name="firstName"
                control={control}
                render={({ field }) => (
                  <Input {...field} placeholder="First Name" size="large" style={{ borderRadius: 'var(--radius-md)' }} />
                )}
              />
            </Form.Item>

            {/* Last Name */}
            <Form.Item
              label="Last Name"
              required
              validateStatus={errors.lastName ? 'error' : ''}
              help={errors.lastName?.message}
            >
              <Controller
                name="lastName"
                control={control}
                render={({ field }) => (
                  <Input {...field} placeholder="Last Name" size="large" style={{ borderRadius: 'var(--radius-md)' }} />
                )}
              />
            </Form.Item>

            {/* Phone */}
            <Form.Item
              label="Phone Number"
              required
              validateStatus={errors.phone ? 'error' : ''}
              help={errors.phone?.message}
            >
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <Input {...field} placeholder="Phone Number (e.g. 9876543210)" size="large" style={{ borderRadius: 'var(--radius-md)' }} />
                )}
              />
            </Form.Item>

            {/* Email (Read-only) */}
            <Form.Item label="Email Address">
              <Input value={profile?.email ?? ''} disabled size="large" style={{ borderRadius: 'var(--radius-md)' }} />
            </Form.Item>

            {/* Date of Birth */}
            <Form.Item
              label="Date of Birth"
              validateStatus={errors.dateOfBirth ? 'error' : ''}
              help={errors.dateOfBirth?.message}
            >
              <Controller
                name="dateOfBirth"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
                    size="large"
                    format="YYYY-MM-DD"
                    value={field.value ? dayjs(field.value) : null}
                    onChange={(date) => field.onChange(date ? date.format('YYYY-MM-DD') : null)}
                    disabledDate={(current) => current && current > dayjs().endOf('day')}
                  />
                )}
              />
            </Form.Item>

            {/* Gender */}
            <Form.Item
              label="Gender"
              required
              validateStatus={errors.gender ? 'error' : ''}
              help={errors.gender?.message}
            >
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    placeholder="Select Gender"
                    size="large"
                    style={{ borderRadius: 'var(--radius-md)' }}
                    options={[
                      { value: 'MALE', label: 'Male' },
                      { value: 'FEMALE', label: 'Female' },
                      { value: 'OTHER', label: 'Other' },
                    ]}
                  />
                )}
              />
            </Form.Item>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--color-border-light)' }}>
            <Button onClick={handleCancelClick} disabled={isSaving} style={{ borderRadius: 'var(--radius-md)' }}>
              Cancel
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={isSaving}
              icon={<SaveOutlined />}
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              Save Changes
            </Button>
          </div>
        </Form>
      )}
    </AppCard>
  );
}

export default PatientProfileSection;
