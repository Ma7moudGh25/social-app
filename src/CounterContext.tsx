import React from 'react'
import { CounterContext } from './CounterContextValue'

export default function CounterContextProvider({children}:{
  children:React.ReactNode;
}) {
 const [counter,setCounter]=React.useState(0);
 function increase()
 {
  setCounter((prev)=>prev+1);
 }
  return (
    <CounterContext.Provider value={{counter,increase}}>
      {children}
      </CounterContext.Provider>

  )
}

