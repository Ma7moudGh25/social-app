import axios from 'axios';
import type { ProfileResponse } from './ProfileInterface';


export async function ProfileApi(): Promise<ProfileResponse> {
  const token = localStorage.getItem('PersonToken');
  const res = await axios.get('https://route-posts.routemisr.com/users/profile-data',{
    headers:{
      AUTHORIZATION:`Bearer ${token}`
    }
    
  });
  return res.data;
}

