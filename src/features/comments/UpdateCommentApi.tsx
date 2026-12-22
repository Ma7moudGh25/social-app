import axios from 'axios';

export async function UpdateCommentApi(postId: string, commentId: string, content: string) {
  const token = localStorage.getItem('PersonToken');
  return axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    { content },
    { headers: { Authorization: `Bearer ${token}` } },
  );
}
