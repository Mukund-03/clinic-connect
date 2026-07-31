import { useState, useEffect, useCallback, useRef } from 'react';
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

  const urlQuery = searchParams.get('query') || '';
  const urlSpecialization = searchParams.get('specialization') || '';

  // Local state for instant typing UI
  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const debounceTimerRef = useRef(null);

  // Keep local searchTerm in sync if URL parameter changes externally
  useEffect(() => {
    setSearchTerm(urlQuery);
  }, [urlQuery]);

  // Immediate commit function to update URL search params
  const commitSearchQuery = useCallback(
    (text) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      const trimmed = text.trim();
      const nextParams = new URLSearchParams(searchParams);
      if (trimmed) {
        nextParams.set('query', trimmed);
      } else {
        nextParams.delete('query');
      }
      setSearchParams(nextParams, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  // 450ms Debounce effect on input typing
  useEffect(() => {
    if (searchTerm.trim() === urlQuery) return;

    debounceTimerRef.current = setTimeout(() => {
      commitSearchQuery(searchTerm);
    }, 450);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchTerm, urlQuery, commitSearchQuery]);

  // Handle immediate search on Enter key press
  const handlePressEnter = () => {
    commitSearchQuery(searchTerm);
  };

  // API parameters matching GET /api/v1/doctors?query=...&specialization=...
  const apiParams = {};
  if (urlQuery) apiParams.query = urlQuery;
  if (urlSpecialization) apiParams.specialization = urlSpecialization;

  const { doctors, isLoading, isFetching, isError, refetch } = useDoctorSearch(apiParams);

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
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    setSearchTerm('');
    setSearchParams({}, { replace: true });
  };

  const handleViewProfile = (doctorId) => {
    navigate(`/doctors/${doctorId}`);
  };

  const hasActiveFilters = Boolean(urlQuery || urlSpecialization);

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
        onPressEnter={handlePressEnter}
        specializationQuery={urlSpecialization}
        onSpecializationChange={handleSpecializationChange}
        onResetFilters={handleResetFilters}
        isSearching={isFetching}
      />

      {/* Initial Skeleton Loading State (only on initial load with no cached data) */}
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

      {/* Doctor Cards Directory (stale/cached data is preserved while isFetching is true) */}
      {!isLoading && !isError && doctors.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 24,
            opacity: isFetching ? 0.8 : 1,
            transition: 'opacity 0.2s ease-in-out',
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
