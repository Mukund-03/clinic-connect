import { Input, Select, Button, Spin } from 'antd';
import { SearchOutlined, ClearOutlined, FilterOutlined } from '@ant-design/icons';
import { AppCard } from '../../../components/common';
import { useSpecializations } from '../hooks/useSpecializations';

export function DoctorSearchFilters({
  searchQuery,
  onSearchChange,
  onPressEnter,
  specializationQuery,
  onSpecializationChange,
  onResetFilters,
  isSearching = false,
}) {
  const { specializations, isLoading: isLoadingSpecializations } = useSpecializations();
  const hasActiveFilters = Boolean(searchQuery || specializationQuery);

  const specializationOptions = specializations.map((spec) => ({
    label: spec.name,
    value: spec.name,
  }));

  return (
    <AppCard style={{ marginBottom: 24 }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 16,
          alignItems: 'flex-end',
        }}
      >
        {/* Dominant Search Input (Doctors & Clinics) */}
        <div style={{ flex: '1 1 320px', minWidth: 260 }}>
          <label
            style={{
              display: 'block',
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--color-text-secondary)',
              marginBottom: 6,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Search
          </label>
          <Input
            placeholder="Search doctors or clinics..."
            prefix={<SearchOutlined style={{ color: 'var(--color-text-tertiary)', fontSize: 16 }} />}
            suffix={isSearching ? <Spin size="small" /> : null}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onPressEnter={onPressEnter}
            allowClear
            size="large"
            style={{ borderRadius: 'var(--radius-md)' }}
          />
        </div>

        {/* Specialization Filter Dropdown */}
        <div style={{ flex: '0 1 240px', minWidth: 200 }}>
          <label
            style={{
              display: 'block',
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--color-text-secondary)',
              marginBottom: 6,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Specialization
          </label>
          <Select
            showSearch
            allowClear
            size="large"
            placeholder="All Specializations"
            value={specializationQuery || undefined}
            onChange={(val) => onSpecializationChange(val || '')}
            options={specializationOptions}
            loading={isLoadingSpecializations}
            suffixIcon={<FilterOutlined style={{ color: 'var(--color-text-tertiary)' }} />}
            style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
            filterOption={(input, option) =>
              (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
            }
          />
        </div>

        {/* Reset Action */}
        {hasActiveFilters && (
          <div>
            <Button
              icon={<ClearOutlined />}
              onClick={onResetFilters}
              size="large"
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              Clear
            </Button>
          </div>
        )}
      </div>
    </AppCard>
  );
}

export default DoctorSearchFilters;
