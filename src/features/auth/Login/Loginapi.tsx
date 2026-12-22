import axios from 'axios';

import type { LoginDataType } from '../../Home/LoginSchema';
export async function Loginapi(formData:LoginDataType) {
  const res = await axios.post('https://route-posts.routemisr.com/users/signin',  formData ).then((response) => {
    return response;
  }).catch((error) => {
    return error.response;
  });
  return res;
}
