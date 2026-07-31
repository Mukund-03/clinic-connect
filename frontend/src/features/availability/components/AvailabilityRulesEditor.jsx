import { useState } from 'react';
import { Button, Popconfirm, Typography } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { AppCard } from '../../../components/common';
import AvailabilityRuleFormModal from './AvailabilityRuleFormModal';
import { useDeleteAvailabilityRule, useCreateAvailabilityRule, useUpdateAvailabilityRule } from '../hooks/useAvailabilityRules';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const { Text } = Typography;

const DAYS = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
];

const formatTime = (timeStr) => {
  if (!timeStr) return '';
  return dayjs(timeStr, 'HH:mm:ss').format('hh:mm A');
};

export function AvailabilityRulesEditor({ rules, clinicId, consultationTypeId }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);

  const createRuleMutation = useCreateAvailabilityRule();
  const updateRuleMutation = useUpdateAvailabilityRule();
  const deleteRuleMutation = useDeleteAvailabilityRule();

  const handleOpenAdd = (day) => {
    setSelectedDay(day);
    setEditingRule(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (rule) => {
    setSelectedDay(rule.dayOfWeek);
    setEditingRule(rule);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingRule(null);
    setSelectedDay(null);
  };

  const handleSubmit = async (payload) => {
    if (editingRule) {
      await updateRuleMutation.mutateAsync({
        ruleId: editingRule.id,
        clinicId,
        payload,
      });
    } else {
      await createRuleMutation.mutateAsync({
        clinicId,
        payload,
      });
    }
  };

  const handleDelete = async (ruleId) => {
    await deleteRuleMutation.mutateAsync({ ruleId, clinicId });
  };

  const isSubmitting = createRuleMutation.isPending || updateRuleMutation.isPending;

  // Group rules by day
  const rulesByDay = DAYS.reduce((acc, day) => {
    acc[day] = rules.filter((r) => r.dayOfWeek === day).sort((a, b) => a.startTime.localeCompare(b.startTime));
    return acc;
  }, {});

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {DAYS.map((day) => (
          <AppCard key={day} style={{ display: 'flex', flexDirection: 'column', height: '100%' }} padding="0">
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--color-border-light)',
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--color-text-primary)', textTransform: 'capitalize' }}>
                {day.toLowerCase()}
              </h3>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  padding: '4px 8px',
                  borderRadius: 12,
                  background: rulesByDay[day].length > 0 ? 'var(--color-primary-light)' : 'var(--color-surface-hover)',
                  color: rulesByDay[day].length > 0 ? 'var(--color-primary)' : 'var(--color-text-tertiary)',
                }}
              >
                {rulesByDay[day].length} Session{rulesByDay[day].length !== 1 && 's'}
              </div>
            </div>

            <div style={{ flex: 1, padding: '16px 20px', background: 'var(--color-background-light)' }}>
              {rulesByDay[day].length === 0 ? (
                <div style={{ color: 'var(--color-text-tertiary)', fontSize: 14, textAlign: 'center', padding: '24px 0' }}>
                  No sessions scheduled
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {rulesByDay[day].map((rule) => (
                    <div
                      key={rule.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px',
                        background: 'var(--color-surface)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border-light)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-text-primary)' }}>
                        <ClockCircleOutlined style={{ color: 'var(--color-primary)', fontSize: 14 }} />
                        <span style={{ fontSize: 14, fontWeight: 500 }}>
                          {formatTime(rule.startTime)} – {formatTime(rule.endTime)}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Button
                          type="text"
                          icon={<EditOutlined />}
                          size="small"
                          onClick={() => handleOpenEdit(rule)}
                          style={{ color: 'var(--color-text-secondary)' }}
                        />
                        <Popconfirm
                          title="Delete session"
                          description="Are you sure you want to delete this session?"
                          onConfirm={() => handleDelete(rule.id)}
                          okText="Yes, delete"
                          cancelText="Cancel"
                          okButtonProps={{ danger: true, loading: deleteRuleMutation.isPending && deleteRuleMutation.variables?.ruleId === rule.id }}
                        >
                          <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            size="small"
                          />
                        </Popconfirm>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div
              style={{
                padding: '16px 20px',
                borderTop: '1px solid var(--color-border-light)',
                background: 'var(--color-surface)',
                borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
              }}
            >
              <Button
                type="dashed"
                block
                icon={<PlusOutlined />}
                onClick={() => handleOpenAdd(day)}
                style={{ borderRadius: 'var(--radius-md)', borderColor: 'var(--color-primary-light)', color: 'var(--color-primary)' }}
              >
                Add Session
              </Button>
            </div>
          </AppCard>
        ))}
      </div>

      <AvailabilityRuleFormModal
        open={modalOpen}
        rule={editingRule}
        dayOfWeek={selectedDay}
        consultationTypeId={consultationTypeId}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </>
  );
}

export default AvailabilityRulesEditor;
