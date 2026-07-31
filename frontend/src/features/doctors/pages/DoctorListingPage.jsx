import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from 'antd';
import { ReloadOutlined, UserOutlined } from '@ant-design/icons';
import { PageContainer, PageHeader, EmptyState, SkeletonCard, AppCard } from '../../../components/common';
import { useDoctorSearch } from '../hooks/useDoctorSearch';
import DoctorCard from '../components/DoctorCard';
import DoctorSearchFilters from '../components/DoctorSearchFilters';

export function DoctorListingPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlName = searchParams.get('name') || '';
  const urlSpecialization = searchParams.get('specialization') || '';

  // Local state for instant feedback on input typing
  const [searchTerm, setSearchTerm] = useState(urlName);

  // Keep local searchTerm in sync if URL parameter changes externally
  useEffect(() => {
    setSearchTerm(urlName);
  }, [urlName]);

  // Debounce search term update to URL search params (~450ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm !== urlName) {
        const nextParams = new URLSearchParams(searchParams);
        if (searchTerm.trim()) {
          nextParams.set('name', searchTerm.trim());
        } else {
          nextParams.delete('name');
        }
        setSearchParams(nextParams, { replace: true });
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [searchTerm, urlName, searchParams, setSearchParams]);

  // API parameters
  const apiParams = {};
  if (urlName) apiParams.name = urlName;
  if (urlSpecialization) apiParams.specialization = urlSpecialization;

  const { doctors, isLoading, isError, refetch } = useDoctorSearch(apiParams);

  const handleSearchChange = (val) => {
    setSearchTerm(val);
  };

  const handleSpecializationChange = (val) => {
    const nextParams = new URLSearchParams(searchParams);
    if (val) {
      nextParams.set('specialization', val);
    } else {
      nextParams.delete('specialization');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSearchParams({}, { replace: true });
  };

  const handleViewProfile = (doctorId) => {
    navigate(`/doctors/${doctorId}`);
  };

  const hasActiveFilters = Boolean(urlName || urlSpecialization);

  return (
    <PageContainer>
      <PageHeader
        title="Find Doctors"
        subtitle="Search doctors or clinics and connect with healthcare specialists."
      />

      {/* Filter Bar */}
      <DoctorSearchFilters
        searchQuery={searchTerm}
        onSearchChange={handleSearchChange}
        specializationQuery={urlSpecialization}
        onSpecializationChange={handleSpecializationChange}
        onResetFilters={handleResetFilters}
      />

      {/* Skeleton Loading State */}
      {isLoading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
          <SkeletonCard rows={4} />
          <SkeletonCard rows={4} />
          <SkeletonCard rows={4} />
        </div>
      )}

      {/* Error State */}
      {isError && !isLoading && (
        <AppCard padding="40px" style={{ textAlign: 'center' }}>
          <EmptyState
            icon={<UserOutlined style={{ fontSize: 40, color: 'var(--color-danger)' }} />}
            title="Failed to Load Doctors"
            description="We encountered an issue searching for doctors. Please try again."
            action={
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={() => refetch()}
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                Retry
              </Button>
            }
          />
        </AppCard>
      )}

      {/* Empty State */}
      {!isLoading && !isError && doctors.length === 0 && (
        <AppCard padding="48px" style={{ textAlign: 'center' }}>
          <EmptyState
            icon={
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'var(--color-primary-light)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  margin: '0 auto 16px',
                }}
              >
                <UserOutlined />
              </div>
            }
            title={hasActiveFilters ? 'No Doctors Match Your Search' : 'No Doctors Available'}
            description={
              hasActiveFilters
                ? 'Try adjusting or clearing your search filters to find available doctors.'
                : 'There are currently no doctor profiles available in the system.'
            }
            action={
              hasActiveFilters ? (
                <Button
                  type="primary"
                  onClick={handleResetFilters}
                  style={{ borderRadius: 'var(--radius-md)' }}
                >
                  Clear Search Filters
                </Button>
              ) : undefined
            }
          />
        </AppCard>
      )}

      {/* Doctor Cards Directory */}
      {!isLoading && !isError && doctors.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 24,
          }}
        >
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.doctorId}
              doctor={doctor}
              onViewProfile={handleViewProfile}
            />
          ))}
        </div>
      )}
    </PageContainer>
  );
}

export default DoctorListingPage;
