import axios from 'axios';

export type SuggestedUser = {
  _id: string;
  name: string;
  username: string;
  photo: string;
};

export async function GetSuggestionsApi(): Promise<SuggestedUser[]> {
  const token = localStorage.getItem('PersonToken');
  if (!token) throw new Error('No token found in localStorage');

  const { data } = await axios.get('https://route-posts.routemisr.com/users/suggestions?limit=5', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const suggestions = data?.data?.suggestions ?? data?.suggestions;
  return Array.isArray(suggestions) ? suggestions : [];
}
