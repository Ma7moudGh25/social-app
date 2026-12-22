import axios from 'axios';

export async function LikePostApi(postId: string) {
  const token = localStorage.getItem('PersonToken');
  if (!token) throw new Error('You must be signed in to like posts.');

  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/like`,
    undefined,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return data;
}
