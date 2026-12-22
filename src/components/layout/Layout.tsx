

import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import NavbarCom from './NavbarCom'
import { useLocation } from 'react-router-dom'

export default function Layout() {
  const { pathname } = useLocation();
  const isSignedIn = Boolean(localStorage.getItem('PersonToken'));
  const isAuthPage = !isSignedIn && (pathname === '/' || pathname === '/login' || pathname === '/register');
  const isFeedPage = isSignedIn && (pathname === '/' || pathname === '/feed');

  return (
    <div className={isAuthPage ? 'min-h-screen bg-slate-100' : 'min-h-screen'}>
      {!isAuthPage && <NavbarCom/>}
      <div className={isAuthPage ? 'min-h-screen' : isFeedPage ? 'w-full' : 'container'}>
        <Outlet/>
      </div>
      {!isAuthPage && <Footer/>}
    </div>
  )
}

