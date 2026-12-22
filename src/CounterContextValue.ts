import { createContext } from 'react'

type CounterContextValue = {
  counter: number
  increase: () => void
}

export const CounterContext = createContext<CounterContextValue | null>(null)
