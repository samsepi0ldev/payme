import { useState } from 'react'

import { formatCurrency } from '../utils'

export function useCurrencyInput(initialValue = 0) {
  const [value, setValue] = useState(initialValue)
  const [displayValue, setDisplayValue] = useState(formatCurrency(initialValue))

  function handleTextChange(text: string) {
    const numbers = text.replace(/\D/g, '')
    const amount = parseInt(numbers || '0') / 100

    setValue(amount)
    setDisplayValue(formatCurrency(amount))
  }

  return {
    value,
    displayValue,
    onChangeText: handleTextChange,
  }
}
