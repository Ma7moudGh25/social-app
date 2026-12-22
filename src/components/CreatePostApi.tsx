import axios from 'axios';



export async function CreatePostApi(formData: FormData) {
  const token = localStorage.getItem('PersonToken');
   const res = await axios.post(`https://route-posts.routemisr.com/posts`,formData,{
    headers:{
      AUTHORIZATION:`Bearer ${token}`
    }
    
  });
  return res;
}
