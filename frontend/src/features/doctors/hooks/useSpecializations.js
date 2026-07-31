import { useQuery } from '@tanstack/react-query';
import { getSpecializations } from '../api/doctors.api';

export function useSpecializations() {
  const query = useQuery({
    queryKey: ['specializations'],
    queryFn: getSpecializations,
    staleTime: 10 * 60 * 1000,
  });

  return {
    specializations: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
