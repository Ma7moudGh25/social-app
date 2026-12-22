import axios from 'axios';



export async function CreateCommentApi(formData: FormData, postId: string) {
  const token = localStorage.getItem('PersonToken');
   const res = await axios.post(`https://route-posts.routemisr.com/posts/${postId}/comments`,formData,{
    headers:{
      AUTHORIZATION:`Bearer ${token}`
    }
    
  });
  return res;
}
