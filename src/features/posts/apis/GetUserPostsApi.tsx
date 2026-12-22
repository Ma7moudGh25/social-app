import axios from "axios";
import { type ProfileResponse } from "../../Profile/ProfileInterface";
export default async function getUserProfile(userId: string): Promise<ProfileResponse> {

  const token = localStorage.getItem('PersonToken');
  if (!token) {
    throw new Error('No token found in localStorage');
  }
  const { data } = await axios.get(`https://route-posts.routemisr.com/users/${userId}/profile`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  
  
  return data;
}
