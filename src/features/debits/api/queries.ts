import { useQuery } from '@tanstack/react-query';

import { getDebts, getDebtById } from '../../../services/debt-service';

export function useDebts () {
  return useQuery({
    queryKey: ['debts'],
    queryFn: getDebts
  })
}

export function useDebtById ({ id }: { id: number }) {
  return useQuery({
    queryKey: ['debt', id],
    queryFn: () => getDebtById({ id }),
    enabled: id !== undefined
  })
}
