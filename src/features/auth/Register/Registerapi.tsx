
import axios from 'axios';
import { type RegisterDataType } from '../../Home/Schema';
export async function Registerapi(formData:RegisterDataType) {
  const res = await axios.post('https://route-posts.routemisr.com/users/signup',  formData ).then((response) => {
    return response;
  }).catch((error) => {
    return error.response;
  });
  return res;
}

