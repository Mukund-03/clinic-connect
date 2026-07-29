import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { getPatientProfile, updatePatientProfile } from '../api/patientProfile.api';

export const PATIENT_PROFILE_QUERY_KEY = ['profile', 'patient'];

export function usePatientProfile() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: PATIENT_PROFILE_QUERY_KEY,
    queryFn: getPatientProfile,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const mutation = useMutation({
    mutationFn: updatePatientProfile,
    onSuccess: (updatedData) => {
      queryClient.setQueryData(PATIENT_PROFILE_QUERY_KEY, updatedData);
      queryClient.invalidateQueries({ queryKey: PATIENT_PROFILE_QUERY_KEY });
      message.success('Profile updated successfully');
    },
  });

  return {
    profile: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    updateProfile: mutation.mutateAsync,
    isUpdating: mutation.isPending,
  };
}
