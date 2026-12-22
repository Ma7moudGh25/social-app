import React from 'react'
import Feed from '../features/Feed';

export default function MainRouting({children}:{children:React.ReactNode}) {
 const token = localStorage.getItem('PersonToken');
   if(token) return <><Feed></Feed></>
   else return children
}
