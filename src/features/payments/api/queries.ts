import { useQuery } from '@tanstack/react-query'

import { getReports } from '../../../services/reports-services'

export function useGetReports(date: Date) {
  return useQuery({
    queryKey: ['reports', date],
    queryFn: () => getReports(date),
  })
}
