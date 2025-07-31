import { useMutation, useQueryClient } from '@tanstack/react-query'

import {
  createDebit,
  deleteDebit,
  updateDebit,
} from '../../../services/debt-service'

export function useCreateDebt() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createDebit,
    onSuccess: (_, d) => {
      queryClient.invalidateQueries({ queryKey: ['debts'] })
      queryClient.invalidateQueries({ queryKey: ['customer', d.customerId] })
    },
  })
}

export function useUpdateDebt() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateDebit,
    onSuccess: (id, _) => {
      queryClient.invalidateQueries({ queryKey: ['debts'] })
      queryClient.invalidateQueries({ queryKey: ['debt', id] })
    },
  })
}

export function useDeleteDebt() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteDebit,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['debts'] }),
  })
}
