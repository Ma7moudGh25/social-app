import axios from 'axios';

export type ChangePasswordPayload = {
  password: string;
  newPassword: string;
};

export async function ChangePasswordApi(payload: ChangePasswordPayload) {
  const token = localStorage.getItem('PersonToken');
  if (!token) throw new Error('You must be signed in to change your password.');

  const { data } = await axios.patch(
    'https://route-posts.routemisr.com/users/change-password',
    payload,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return data;
}
