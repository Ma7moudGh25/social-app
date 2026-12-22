
import { createHashRouter, RouterProvider } from 'react-router'
import './App.css'
import Layout from './components/layout/Layout';
import UpdatePostCom from './components/UpdatePostCom.tsx'
import Profile from './features/Profile/Profile';
import { RegisterCom } from './features/auth/Register/RegisterCom';
import Feed from './features/Feed.tsx';
import LoginCom from './features/auth/Login/LoginCom';
import ProtectedRoute from './components/ProtectedRoute.tsx';
import MainRouting from './components/MainRouting.tsx';
import ChangePasswordCom from './features/auth/ChangePasswordCom.tsx';
import NotificationsPage from './features/notifications/NotificationsPage.tsx';
import PostDetailsCom from './components/PostDetailsCom.tsx';

function App() {
  
  const router = createHashRouter([
    
    {path: '/', element: <Layout/>,children:
      [
        {index:true,element:<MainRouting><RegisterCom/></MainRouting>},
      {path: '/profile/:id', element: <ProtectedRoute><Profile/></ProtectedRoute>},
      {path: '/profile', element: <ProtectedRoute><Profile/></ProtectedRoute>},
      {path: '/feed', element: <ProtectedRoute><Feed/></ProtectedRoute>},
      {path: '/notifications', element: <ProtectedRoute><NotificationsPage/></ProtectedRoute>},
      {path: '/settings/password', element: <ProtectedRoute><ChangePasswordCom/></ProtectedRoute>},
      {path: '/login', element: <MainRouting><LoginCom/></MainRouting>},
      {path:'/register',element:<MainRouting><RegisterCom/></MainRouting>},
      {path:'/updatePost/:id',element:<UpdatePostCom/>},
      {path:'/postDetails/:id',element:<PostDetailsCom/>}
    ]}
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
