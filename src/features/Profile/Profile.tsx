import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { ProfileApi } from './ProfileApi';
import getUserProfile from '../posts/apis/GetUserPostsApi';
import { GetUserPostsApi } from '../../components/GetUserPostsApi';
import PostCom from '../../components/PostCom';

export default function Profile() {
  const { id } = useParams<{ id: string }>();

  const profileQuery = useQuery({
    queryKey: ['profile', id ?? 'me'],
    queryFn: () => id ? getUserProfile(id) : ProfileApi(),
  });

  const user = profileQuery.data?.data?.user;
  const userId = user?._id;

  const postsQuery = useQuery({
    queryKey: ['user-posts', userId],
    queryFn: () => GetUserPostsApi(userId!),
    enabled: Boolean(userId),
  });

  if (profileQuery.isLoading) return <p className="py-10 text-center text-gray-500">Loading profile…</p>;
  if (profileQuery.isError || !user) return <p role="alert" className="py-10 text-center text-red-600">Could not load this profile.</p>;

  return <main className="mx-auto my-8 w-full max-w-3xl px-3">
    <section className="mb-6 rounded-xl bg-white p-6 text-center shadow-sm">
      <img className="mx-auto h-28 w-28 rounded-full object-cover" src={user.photo} />
      <h1 className="mt-3 text-2xl font-semibold text-gray-900">{user.name}</h1>
      <p className="mt-1 text-gray-500">@{user.username}</p>
      <div className="mt-5 flex justify-center gap-8 text-sm text-gray-600">
        <p><strong className="block text-lg text-gray-900">{user.followersCount}</strong>Followers</p>
        <p><strong className="block text-lg text-gray-900">{user.followingCount}</strong>Following</p>
        <p><strong className="block text-lg text-gray-900">{user.bookmarksCount}</strong>Bookmarks</p>
      </div>
    </section>

    <section aria-labelledby="profile-posts-heading" className="space-y-4">
      <h2 id="profile-posts-heading" className="text-xl font-semibold text-gray-900">Posts</h2>
      {postsQuery.isLoading && <p className="py-6 text-center text-gray-500">Loading posts…</p>}
      {postsQuery.isError && <p role="alert" className="py-6 text-center text-red-600">Could not load this user’s posts.</p>}
      {postsQuery.data?.data?.posts.map((post) => <PostCom key={post._id} post={post} />)}
      {!postsQuery.isLoading && !postsQuery.isError && postsQuery.data?.data?.posts.length === 0 && <p className="py-6 text-center text-gray-500">No posts yet.</p>}
    </section>
  </main>;
}
