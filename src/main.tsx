// import React from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'
import AuthContextProvider from './AuthContext.tsx'
// import CounterContextProvider from './CounterContext.tsx'
const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
  <AuthContextProvider>
<App />
  </AuthContextProvider>
 </QueryClientProvider>
   
  
)
