import { useQuery } from '@tanstack/react-query';
import { getPublicDoctorProfile } from '../api/doctors.api';

export function useDoctorPublicProfile(doctorId) {
  const query = useQuery({
    queryKey: ['doctors', 'public-profile', doctorId],
    queryFn: () => getPublicDoctorProfile(doctorId),
    enabled: Boolean(doctorId),
    staleTime: 5 * 60 * 1000,
  });

  return {
    doctor: query.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
