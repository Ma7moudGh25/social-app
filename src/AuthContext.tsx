import React, { useState } from 'react'
import { AuthContext } from './AuthContextValue'

export default function AuthContextProvider({children}:{children:React.ReactNode}) {
  const [isLogin, setLogin] = useState<string|null>(()=>localStorage.getItem('PersonToken'));
  const [name, setUser] = useState<string|null>(()=>localStorage.getItem('userData'));
  
  return (
    <AuthContext.Provider value = {{ isLogin,setLogin , name , setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

