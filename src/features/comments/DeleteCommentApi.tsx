import axios from 'axios';



export async function DeleteCommentApi(id:string,commentId:string) {
  const token = localStorage.getItem('PersonToken');
   const res = await axios.delete(`https://route-posts.routemisr.com/posts/${id}/comments/${commentId}`,{
    headers:{
      AUTHORIZATION:`Bearer ${token}`
    }
    
  });
  return res;
}
