import axios from "axios";
import { type Root } from "./FeedDataTypes";
export default async function getFeed(): Promise<Root> {

  const token = localStorage.getItem('PersonToken');
  if (!token) {
    throw new Error('No token found in localStorage');
  }
  const { data } = await axios.get('https://route-posts.routemisr.com/posts', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  
  
  return data;
}

