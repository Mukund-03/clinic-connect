import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import {
  getDoctorClinics,
  getClinicById,
  createClinic,
  updateClinic,
  deleteClinic,
} from '../api/clinics.api';

export const CLINICS_QUERY_KEY = ['clinics'];
export const CLINIC_DETAIL_QUERY_KEY = (id) => ['clinics', id];

/**
 * Hook to fetch list of summary clinics for the logged-in doctor,
 * along with detailed clinic information for each.
 */
export function useDoctorClinics() {
  const query = useQuery({
    queryKey: CLINICS_QUERY_KEY,
    queryFn: getDoctorClinics,
    staleTime: 5 * 60 * 1000,
  });

  return {
    clinics: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}

/**
 * Hook to fetch full clinic details by ID
 */
export function useClinicDetail(clinicId) {
  const query = useQuery({
    queryKey: CLINIC_DETAIL_QUERY_KEY(clinicId),
    queryFn: () => getClinicById(clinicId),
    enabled: Boolean(clinicId),
    staleTime: 5 * 60 * 1000,
  });

  return {
    clinic: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}

/**
 * Mutation hook for creating a new clinic
 */
export function useCreateClinic() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createClinic,
    onSuccess: (newClinic) => {
      queryClient.invalidateQueries({ queryKey: CLINICS_QUERY_KEY });
      if (newClinic?.id) {
        queryClient.setQueryData(CLINIC_DETAIL_QUERY_KEY(newClinic.id), newClinic);
      }
      message.success('Clinic created successfully!');
    },
  });
}

/**
 * Mutation hook for updating a clinic
 */
export function useUpdateClinic() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ clinicId, payload }) => updateClinic(clinicId, payload),
    onSuccess: (updatedClinic, variables) => {
      queryClient.invalidateQueries({ queryKey: CLINICS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: CLINIC_DETAIL_QUERY_KEY(variables.clinicId) });
      queryClient.setQueryData(CLINIC_DETAIL_QUERY_KEY(variables.clinicId), updatedClinic);
      message.success('Clinic updated successfully!');
    },
  });
}

/**
 * Mutation hook for deleting a clinic
 */
export function useDeleteClinic() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteClinic,
    onSuccess: (_, clinicId) => {
      queryClient.invalidateQueries({ queryKey: CLINICS_QUERY_KEY });
      queryClient.removeQueries({ queryKey: CLINIC_DETAIL_QUERY_KEY(clinicId) });
      message.success('Clinic deleted successfully!');
    },
  });
}
