import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { searchDoctors } from '../api/doctors.api';

export function useDoctorSearch(params = {}) {
  const { query: searchQuery, specialization } = params;

  // Minimum search length rule:
  // If search text is 1 or 2 characters and no specialization is selected, disable query execution.
  const trimmedQuery = searchQuery ? searchQuery.trim() : '';
  const isSearchTooShort = trimmedQuery.length > 0 && trimmedQuery.length < 3;
  const isEnabled = !isSearchTooShort || Boolean(specialization);

  const queryResult = useQuery({
    queryKey: ['doctors', 'search', params],
    queryFn: ({ signal }) => searchDoctors(params, signal),
    enabled: isEnabled,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    placeholderData: keepPreviousData,
  });

  return {
    doctors: queryResult.data ?? [],
    // Initial loading state: loading with no cached data
    isLoading: queryResult.isLoading && !queryResult.data,
    // Background fetching state for subsequent searches
    isFetching: queryResult.isFetching,
    isError: queryResult.isError,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
