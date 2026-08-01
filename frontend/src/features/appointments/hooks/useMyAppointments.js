import { useQuery } from '@tanstack/react-query';
import { getMyAppointments } from '../api/appointments.api';

export const MY_APPOINTMENTS_QUERY_KEY = ['appointments', 'me'];

/**
 * Hook to fetch the authenticated patient's appointments.
 * The backend returns them sorted by appointmentStart descending.
 */
export function useMyAppointments() {
  const query = useQuery({
    queryKey: MY_APPOINTMENTS_QUERY_KEY,
    queryFn: getMyAppointments,
    staleTime: 60 * 1000,
  });

  return {
    appointments: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
