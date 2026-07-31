import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import {
  getConsultationTypes,
  createConsultationType,
  updateConsultationType,
  deleteConsultationType,
} from '../api/consultationTypes.api';

export const CONSULTATION_TYPES_QUERY_KEY = (clinicId) => [
  'clinics',
  clinicId,
  'consultation-types',
];

/**
 * Hook to fetch consultation types for a clinic
 */
export function useConsultationTypes(clinicId) {
  const query = useQuery({
    queryKey: CONSULTATION_TYPES_QUERY_KEY(clinicId),
    queryFn: () => getConsultationTypes(clinicId),
    enabled: Boolean(clinicId),
    staleTime: 5 * 60 * 1000,
  });

  return {
    consultationTypes: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}

/**
 * Mutation hook for creating a consultation type
 */
export function useCreateConsultationType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createConsultationType,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: CONSULTATION_TYPES_QUERY_KEY(variables.clinicId),
      });
      message.success('Consultation type created successfully!');
    },
  });
}

/**
 * Mutation hook for updating a consultation type
 */
export function useUpdateConsultationType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateConsultationType,
    onSuccess: (_, variables) => {
      if (variables.clinicId) {
        queryClient.invalidateQueries({
          queryKey: CONSULTATION_TYPES_QUERY_KEY(variables.clinicId),
        });
      } else {
        queryClient.invalidateQueries({ queryKey: ['clinics'] });
      }
      message.success('Consultation type updated successfully!');
    },
  });
}

/**
 * Mutation hook for deleting a consultation type
 */
export function useDeleteConsultationType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ consultationTypeId, clinicId }) => deleteConsultationType(consultationTypeId),
    onSuccess: (_, variables) => {
      if (variables.clinicId) {
        queryClient.invalidateQueries({
          queryKey: CONSULTATION_TYPES_QUERY_KEY(variables.clinicId),
        });
      } else {
        queryClient.invalidateQueries({ queryKey: ['clinics'] });
      }
      message.success('Consultation type deleted successfully!');
    },
  });
}
