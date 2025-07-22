import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createPayment } from '../../../services/payment-service'

export function useCreatePayment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createPayment,
    onSuccess: (data, _) => {
      queryClient.invalidateQueries({ queryKey: ['debits'] })
      queryClient.invalidateQueries({ queryKey: ['debt', data.debtId] })
      queryClient.invalidateQueries({ queryKey: ['reports'] })
      queryClient.invalidateQueries({ queryKey: ['debts-pending'] })
      queryClient.invalidateQueries({ queryKey: ['customers'] })
    },
  })
}
