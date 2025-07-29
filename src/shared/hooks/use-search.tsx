import { useQuery } from '@tanstack/react-query'
import { searchDataService } from '../../services/search-data-service'

export function useSearch(queryParams: string) {
  return useQuery({
    queryKey: ['search', queryParams],
    queryFn: () => searchDataService(queryParams),
  })
}
