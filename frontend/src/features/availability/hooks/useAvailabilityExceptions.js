import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import {
  getAvailabilityExceptions,
  createAvailabilityException,
  updateAvailabilityException,
  deleteAvailabilityException,
} from '../api/availability.api';

export function useAvailabilityExceptions(clinicId) {
  return useQuery({
    queryKey: ['availability', 'exceptions', clinicId],
    queryFn: () => getAvailabilityExceptions(clinicId),
    enabled: !!clinicId,
  });
}

export function useCreateAvailabilityException() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ clinicId, payload }) => createAvailabilityException(clinicId, payload),
    onSuccess: (_, variables) => {
      message.success('Exception created successfully');
      queryClient.invalidateQueries({ queryKey: ['availability', 'exceptions', variables.clinicId] });
    },
    onError: (error) => {
      message.error(error?.response?.data?.message || 'Failed to create exception');
    },
  });
}

export function useUpdateAvailabilityException() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ exceptionId, clinicId, payload }) => updateAvailabilityException(exceptionId, payload),
    onSuccess: (_, variables) => {
      message.success('Exception updated successfully');
      queryClient.invalidateQueries({ queryKey: ['availability', 'exceptions', variables.clinicId] });
    },
    onError: (error) => {
      message.error(error?.response?.data?.message || 'Failed to update exception');
    },
  });
}

export function useDeleteAvailabilityException() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ exceptionId }) => deleteAvailabilityException(exceptionId),
    onSuccess: (_, variables) => {
      message.success('Exception deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['availability', 'exceptions', variables.clinicId] });
    },
    onError: (error) => {
      message.error(error?.response?.data?.message || 'Failed to delete exception');
    },
  });
}
