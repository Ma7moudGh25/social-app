import { createContext, type Dispatch, type SetStateAction } from 'react'

type AuthContextValue = {
  isLogin: string | null
  setLogin: Dispatch<SetStateAction<string | null>>
  name: string | null
  setUser: Dispatch<SetStateAction<string | null>>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
