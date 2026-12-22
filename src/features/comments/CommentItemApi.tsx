import axios from "axios";
import { type CommentData } from './CommentTypes'

export default async function CommentItemApi(postId: string):Promise<CommentData> {

  const token = localStorage.getItem('PersonToken');
  if (!token) {
    throw new Error('No token found in localStorage');
  }
  const { data } = await axios.get(`https://route-posts.routemisr.com/posts/${postId}/comments`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  
  
  return data;
}
