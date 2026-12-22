import axios from 'axios';
import {type Root} from '../features/FeedDataTypes'


export async function GetUserPostsApi(id: string): Promise<Root> {
  const token = localStorage.getItem('PersonToken');
  if (!token) {
    throw new Error('No token found in localStorage');
  }
  const { data } = await axios.get(`https://route-posts.routemisr.com/users/${id}/posts`,{
    headers:{
      AUTHORIZATION:`Bearer ${token}`
    }
    
  });
  return data;
}
