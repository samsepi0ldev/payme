import { useQuery } from '@tanstack/react-query'

import { getReports } from '../../../services/reports-services'

export function useGetReports() {
  return useQuery({
    queryKey: ['reports'],
    queryFn: getReports,
  })
}
