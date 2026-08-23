import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { getAppointmentDetails, cancelAppointment } from '../api/appointments.api';
import { MY_APPOINTMENTS_QUERY_KEY } from './useMyAppointments';

export const APPOINTMENT_DETAILS_QUERY_KEY = (id) => ['appointments', String(id)];

/**
 * Hook to fetch single appointment details.
 */
export function useAppointmentDetails(appointmentId) {
  const query = useQuery({
    queryKey: APPOINTMENT_DETAILS_QUERY_KEY(appointmentId),
    queryFn: () => getAppointmentDetails(appointmentId),
    enabled: Boolean(appointmentId),
    staleTime: 60 * 1000,
  });

  return {
    appointment: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}

/**
 * Hook to cancel an appointment.
 */
export function useCancelAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (appointmentId) => cancelAppointment(appointmentId),
    onSuccess: (data, appointmentId) => {
      queryClient.invalidateQueries({ queryKey: MY_APPOINTMENTS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: APPOINTMENT_DETAILS_QUERY_KEY(appointmentId),
      });
      message.success('Appointment cancelled successfully');
    },
  });
}
