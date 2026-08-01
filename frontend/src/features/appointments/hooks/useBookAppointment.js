import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { bookAppointment } from '../api/appointments.api';
import { AVAILABLE_SLOTS_QUERY_KEY } from './useAvailableSlots';
import { MY_APPOINTMENTS_QUERY_KEY } from './useMyAppointments';

/** "2026-08-05T10:30:00" -> "2026-08-05" */
function toDateKey(appointmentStart) {
  return typeof appointmentStart === 'string' ? appointmentStart.slice(0, 10) : null;
}

/**
 * Mutation hook for booking an appointment.
 *
 * No onError toast — the axios response interceptor in services/api.js already
 * surfaces the backend message for every failed request. On a 409 (slot taken
 * between render and confirm) the slots are invalidated so the grid refreshes.
 */
export function useBookAppointment() {
  const queryClient = useQueryClient();

  const invalidateSlots = (variables) => {
    queryClient.invalidateQueries({
      queryKey: AVAILABLE_SLOTS_QUERY_KEY(
        variables.consultationTypeId,
        toDateKey(variables.appointmentStart)
      ),
    });
  };

  return useMutation({
    mutationFn: bookAppointment,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: MY_APPOINTMENTS_QUERY_KEY });
      invalidateSlots(variables);
      message.success('Appointment booked successfully!');
    },
    onError: (error, variables) => {
      if (error?.response?.status === 409) {
        invalidateSlots(variables);
      }
    },
  });
}
