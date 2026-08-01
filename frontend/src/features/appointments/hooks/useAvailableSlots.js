import { useQuery } from '@tanstack/react-query';
import { getAvailableSlots } from '../api/appointments.api';

export const AVAILABLE_SLOTS_QUERY_KEY = (consultationTypeId, date) => [
  'appointments',
  'available-slots',
  consultationTypeId,
  date,
];

/**
 * Hook to fetch backend-generated slots for a consultation type on a date.
 *
 * staleTime is 0 because availability is volatile — another patient can take a
 * slot at any moment, so every mount and every date change refetches.
 */
export function useAvailableSlots(consultationTypeId, date) {
  const query = useQuery({
    queryKey: AVAILABLE_SLOTS_QUERY_KEY(consultationTypeId, date),
    queryFn: () => getAvailableSlots(consultationTypeId, date),
    enabled: Boolean(consultationTypeId && date),
    staleTime: 0,
  });

  return {
    slots: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
