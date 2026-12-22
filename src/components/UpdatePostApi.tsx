
import axios from 'axios';



export async function UpdatePostApi(formData: FormData,postId:string) {
  const token = localStorage.getItem('PersonToken');
   const res = await axios.put(`https://route-posts.routemisr.com/posts/${postId}`,formData,{
    headers:{
      AUTHORIZATION:`Bearer ${token}`
    }
    
  });
  return res;
}
