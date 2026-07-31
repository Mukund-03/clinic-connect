import { useQuery } from '@tanstack/react-query';
import { searchDoctors } from '../api/doctors.api';

export function useDoctorSearch(params = {}) {
  const query = useQuery({
    queryKey: ['doctors', 'search', params],
    queryFn: () => searchDoctors(params),
    staleTime: 2 * 60 * 1000,
  });

  return {
    doctors: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
