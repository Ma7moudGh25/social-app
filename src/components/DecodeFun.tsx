import { jwtDecode } from 'jwt-decode'
type userToken = {
  user:string
}
export function DecodeFun()
{
  const token=localStorage.getItem('PersonToken');
  const decode:userToken=jwtDecode(token!);
  return decode.user;
}
