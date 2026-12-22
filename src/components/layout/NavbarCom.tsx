

import {
  Dropdown,
  
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
 
  NavbarToggle,
} from "flowbite-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContextValue";
import { useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { GetUnreadNotificationsCountApi } from "../../features/notifications/NotificationsApi";
import { ProfileApi } from "../../features/Profile/ProfileApi";
export default function NavbarCom() {
  const context = useContext(AuthContext);
  const queryClient = useQueryClient();
  const name = context?.name;
  const { data: unreadCount = 0 } = useQuery({
    queryKey: ['notifications', 'count'],
    queryFn: GetUnreadNotificationsCountApi,
    enabled: Boolean(context?.isLogin),
  });
  const { data: profileData } = useQuery({
    queryKey: ['profile', 'me'],
    queryFn: ProfileApi,
    enabled: Boolean(context?.isLogin),
  });
  const profileUser = profileData?.data?.user;
  const navigate = useNavigate();
  function Logout() {
    localStorage.removeItem("PersonToken");
    localStorage.removeItem("userData");
    context?.setLogin(null);
    context?.setUser(null);
    queryClient.clear();
    navigate("/login", { replace: true });
  }
  return (
    <Navbar fluid rounded>
      <NavbarBrand href="https://flowbite-react.com">
        
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Flowbite React</span>
      </NavbarBrand>
      
      <div className="flex md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <span className="text-white">Social App</span>
          }
        >
          <DropdownHeader>
            <div className="max-w-56 select-text">
              <span className="block truncate text-sm font-semibold">{profileUser?.name ?? name ?? 'User'}</span>
              {profileUser?.username && <span className="block truncate text-xs text-gray-500">@{profileUser.username}</span>}
              {profileUser?.email && <span className="block truncate text-xs text-gray-500">{profileUser.email}</span>}
            </div>
            
          </DropdownHeader>
          <DropdownItem><Link to="/profile">Profile</Link></DropdownItem>
          <DropdownItem><Link to="/settings/password">Change password</Link></DropdownItem>
        
          <DropdownItem onClick={Logout}>Log out</DropdownItem>
        </Dropdown>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
       
        <NavLink className="text-white block py-2 px-4 text-sm hover:bg-gray-100 dark:hover:bg-gray-700" to="/feed">
          Feed
        </NavLink>
        <NavLink className="text-white block py-2 px-4 text-sm hover:bg-gray-100 dark:hover:bg-gray-700" to="/profile">
          Profile
        </NavLink>
        <NavLink className="text-white flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700" to="/notifications">
          <span>Notifications</span>
          {context?.isLogin && unreadCount > 0 && <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-red-600 px-1.5 py-0.5 text-xs font-bold leading-none text-white" aria-label={`${unreadCount} unread notifications`}>
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>}
        </NavLink>
        {!context?.isLogin && <>
          <NavLink className="text-white block py-2 px-4 text-sm hover:bg-gray-100 dark:hover:bg-gray-700" to="/register">Sign up</NavLink>
          <NavLink className="text-white block py-2 px-4 text-sm hover:bg-gray-100 dark:hover:bg-gray-700" to="/login">Sign in</NavLink>
        </>}
      </NavbarCollapse>
    </Navbar>
  );
}





