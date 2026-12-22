import axios from 'axios';



export async function DeletePostApi(id:string) {
  const token = localStorage.getItem('PersonToken');
   const res = await axios.delete(`https://route-posts.routemisr.com/posts/${id}`,{
    headers:{
      AUTHORIZATION:`Bearer ${token}`
    }
    
  });
  return res;
}
