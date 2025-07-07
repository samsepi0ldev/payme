import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createDebit, deleteDebit, updateDebit } from '../../../services/debt-service'

export function useCreateDebt () {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createDebit,
    onSuccess: () => 
      queryClient.invalidateQueries({ queryKey: ['debts'] })
  })
}

export function useUpdateDebt () {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateDebit,
    onSuccess: (id, _) => {
      console.log('=> mutation id: ', id)
      queryClient.invalidateQueries({ queryKey: ['debts'] })
      queryClient.invalidateQueries({ queryKey: ['debt', id] })
    }
  })
}

export function useDeleteDebt () {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteDebit,
    onSuccess: () => 
      queryClient.invalidateQueries({ queryKey: ['debts'] })
  })
}

