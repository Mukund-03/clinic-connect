import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { getDoctorProfile, updateDoctorProfile } from '../api/doctorProfile.api';

export const DOCTOR_PROFILE_QUERY_KEY = ['profile', 'doctor'];

export function useDoctorProfile() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: DOCTOR_PROFILE_QUERY_KEY,
    queryFn: getDoctorProfile,
    staleTime: 5 * 60 * 1000,
  });

  const mutation = useMutation({
    mutationFn: updateDoctorProfile,
    onSuccess: (updatedData) => {
      queryClient.setQueryData(DOCTOR_PROFILE_QUERY_KEY, updatedData);
      queryClient.invalidateQueries({ queryKey: DOCTOR_PROFILE_QUERY_KEY });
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
