import React from 'react'
import LoginCom from '../features/auth/Login/LoginCom';

export default function ProtectedRoute({children}:{children:React.ReactNode}) {
  const token = localStorage.getItem('PersonToken');
  if(token) return <>{children}</>
  else return <LoginCom/>
}
