import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import {
  getAvailabilityRules,
  createAvailabilityRule,
  updateAvailabilityRule,
  deleteAvailabilityRule,
} from '../api/availability.api';

export function useAvailabilityRules(clinicId) {
  return useQuery({
    queryKey: ['availability', 'rules', clinicId],
    queryFn: () => getAvailabilityRules(clinicId),
    enabled: !!clinicId,
  });
}

export function useCreateAvailabilityRule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ clinicId, payload }) => createAvailabilityRule(clinicId, payload),
    onSuccess: (_, variables) => {
      message.success('Availability rule created successfully');
      queryClient.invalidateQueries({ queryKey: ['availability', 'rules', variables.clinicId] });
    },
    onError: (error) => {
      message.error(error?.response?.data?.message || 'Failed to create availability rule');
    },
  });
}

export function useUpdateAvailabilityRule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ruleId, clinicId, payload }) => updateAvailabilityRule(ruleId, payload),
    onSuccess: (_, variables) => {
      message.success('Availability rule updated successfully');
      queryClient.invalidateQueries({ queryKey: ['availability', 'rules', variables.clinicId] });
    },
    onError: (error) => {
      message.error(error?.response?.data?.message || 'Failed to update availability rule');
    },
  });
}

export function useDeleteAvailabilityRule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ruleId }) => deleteAvailabilityRule(ruleId),
    onSuccess: (_, variables) => {
      message.success('Availability rule deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['availability', 'rules', variables.clinicId] });
    },
    onError: (error) => {
      message.error(error?.response?.data?.message || 'Failed to delete availability rule');
    },
  });
}
