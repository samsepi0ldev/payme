import { useQuery } from '@tanstack/react-query'

import {
  getDebtById,
  getDebts,
  getDebtsPendingStats,
} from '../../../services/debt-service'

export function useDebts() {
  return useQuery({
    queryKey: ['debts'],
    queryFn: getDebts,
  })
}

export function useDebtById({ id }: { id: number }) {
  return useQuery({
    queryKey: ['debt', id],
    queryFn: () => getDebtById({ id }),
    enabled: id !== undefined,
  })
}

export function useGetDebtsPending() {
  return useQuery({
    queryKey: ['debts-pending'],
    queryFn: getDebtsPendingStats,
  })
}
