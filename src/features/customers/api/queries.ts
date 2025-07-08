import { useQuery } from '@tanstack/react-query'
import {
  getCustomerById,
  getCustomers,
} from '../../../services/customer-service'

export function useGetCustomerById({ id }: { id: number }) {
  return useQuery({
    queryKey: ['customer', id],
    queryFn: () => getCustomerById({ id }),
    enabled: id !== undefined,
  })
}

export function useGetCustomer() {
  return useQuery({
    queryKey: ['customers'],
    queryFn: getCustomers,
  })
}
