import axios from 'axios';
import {type Post} from '../features/FeedDataTypes'


export async function GetSinglePostApi(id: string): Promise<Post> {
  const token = localStorage.getItem('PersonToken');
  const { data } = await axios.get<{ data: { post: Post } }>(`https://route-posts.routemisr.com/posts/${id}`,{
    headers:{
      AUTHORIZATION:`Bearer ${token}`
    }
    
  });
  return data.data.post;
}
