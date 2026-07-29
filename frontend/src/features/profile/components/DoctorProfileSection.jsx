import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input, InputNumber, Button, Form } from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import { AppCard, SectionHeader } from '../../../components/common';
import ProfileFieldItem from './ProfileFieldItem';
import { doctorProfileSchema } from '../validation/doctorProfile.schema';

export function DoctorProfileSection({ profile, isEditing, onSave, onCancel, isSaving }) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(doctorProfileSchema),
    defaultValues: {
      firstName: profile?.firstName ?? '',
      lastName: profile?.lastName ?? '',
      phone: profile?.phone ?? '',
      experienceYears: profile?.experienceYears ?? 0,
      bio: profile?.bio ?? '',
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        firstName: profile.firstName ?? '',
        lastName: profile.lastName ?? '',
        phone: profile.phone ?? '',
        experienceYears: profile.experienceYears ?? 0,
        bio: profile.bio ?? '',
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* ── Personal & Contact Details ───────────────── */}
      <AppCard padding="24px">
        <SectionHeader
          title="Personal & Contact Information"
          description="Your personal identity and contact details"
          divider
        />

        {!isEditing ? (
          /* View Mode */
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 16 }}>
            <ProfileFieldItem label="First Name" value={profile?.firstName} />
            <ProfileFieldItem label="Last Name" value={profile?.lastName} />
            <ProfileFieldItem label="Phone Number" value={profile?.phone} />
            <ProfileFieldItem label="Email Address" value={profile?.email} />
          </div>
        ) : (
          /* Edit Mode */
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
            </div>
          </Form>
        )}
      </AppCard>

      {/* ── Professional Information ────────────────── */}
      <AppCard padding="24px">
        <SectionHeader
          title="Professional Information"
          description="Your medical practice experience and biography"
          divider
        />

        {!isEditing ? (
          /* View Mode */
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
              <ProfileFieldItem
                label="Medical Registration Number"
                value={profile?.registrationNumber}
              />
              <ProfileFieldItem
                label="Experience (Years)"
                value={
                  profile?.experienceYears != null
                    ? `${profile.experienceYears} Years`
                    : null
                }
              />
            </div>
            <ProfileFieldItem label="Biography" value={profile?.bio} fullWidth />
          </div>
        ) : (
          /* Edit Mode */
          <Form layout="vertical" onFinish={handleSubmit(handleFormSubmit)} style={{ marginTop: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {/* Registration Number (Read-only) */}
              <Form.Item label="Medical Registration Number">
                <Input value={profile?.registrationNumber ?? ''} disabled size="large" style={{ borderRadius: 'var(--radius-md)' }} />
              </Form.Item>

              {/* Experience Years */}
              <Form.Item
                label="Years of Experience"
                validateStatus={errors.experienceYears ? 'error' : ''}
                help={errors.experienceYears?.message}
              >
                <Controller
                  name="experienceYears"
                  control={control}
                  render={({ field }) => (
                    <InputNumber
                      {...field}
                      min={0}
                      max={100}
                      style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
                      size="large"
                      placeholder="e.g. 10"
                      onChange={(val) => field.onChange(val)}
                    />
                  )}
                />
              </Form.Item>
            </div>

            {/* Bio */}
            <Form.Item
              label="Professional Bio"
              validateStatus={errors.bio ? 'error' : ''}
              help={errors.bio?.message}
              style={{ marginTop: 8 }}
            >
              <Controller
                name="bio"
                control={control}
                render={({ field }) => (
                  <Input.TextArea
                    {...field}
                    rows={4}
                    maxLength={2000}
                    showCount
                    placeholder="Write a brief professional summary about your medical practice..."
                    style={{ borderRadius: 'var(--radius-md)' }}
                  />
                )}
              />
            </Form.Item>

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
    </div>
  );
}

export default DoctorProfileSection;
