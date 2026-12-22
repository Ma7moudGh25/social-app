import { useQuery } from '@tanstack/react-query';
import getFeed from './feed.api';
import PostCom from '../components/PostCom';
import CreatePost from '../components/CreatePostCom';
import { useQueryFetch } from '../useQueryFetch';
import { ProfileApi } from './Profile/ProfileApi';
import { Link } from 'react-router-dom';
import { GetSuggestionsApi } from './Profile/GetSuggestionsApi';

export default function Feed() {
  const { data } = useQueryFetch('feed', getFeed);
  const { data: profileData, isLoading: isProfileLoading } = useQuery({
    queryKey: ['profile', 'me'],
    queryFn: ProfileApi,
  });
  const { data: suggestions = [], isLoading: areSuggestionsLoading } = useQuery({
    queryKey: ['suggestions'],
    queryFn: GetSuggestionsApi,
  });
  const user = profileData?.data?.user;

  return <main className="my-4 grid w-full grid-cols-1 gap-6 xl:grid-cols-[2fr_3fr_2fr]">
    <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      {isProfileLoading && <p className="text-sm text-gray-500">Loading profile…</p>}
      {user && <>
        <img className="mx-auto h-24 w-24 rounded-full object-cover" src={user.photo} />
        <h2 className="mt-3 text-center text-lg font-semibold text-gray-900">{user.name}</h2>
        <p className="text-center text-sm text-gray-500">@{user.username}</p>
        <p className="mt-3 break-all text-center text-sm text-gray-600">{user.email}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-center text-sm text-gray-600">
          <p><strong className="block text-base text-gray-900">{user.followersCount}</strong>Followers</p>
          <p><strong className="block text-base text-gray-900">{user.followingCount}</strong>Following</p>
        </div>
      </>}
      {!isProfileLoading && !user && <p className="text-sm text-gray-500">Profile information is unavailable.</p>}
    </aside>

    <section aria-label="Feed posts" className="flex min-w-0 flex-col items-center gap-4">
      <CreatePost />
      {data?.data?.posts?.map((post) => <PostCom key={post._id} post={post} />)}
    </section>

    <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Suggested friends</h2>
      {areSuggestionsLoading && <p className="text-sm text-gray-500">Loading suggestions…</p>}
      {!areSuggestionsLoading && suggestions.length === 0 && <p className="text-sm text-gray-500">No suggestions right now.</p>}
      <ul className="space-y-4">
        {suggestions.map((suggestedUser) => <li key={suggestedUser._id}>
          <Link to={`/profile/${suggestedUser._id}`} className="flex min-w-0 items-center gap-3 rounded-lg hover:bg-gray-50">
            <img src={suggestedUser.photo} className="h-10 w-10 shrink-0 rounded-full object-cover" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-gray-900">{suggestedUser.name}</span>
              <span className="block truncate text-xs text-gray-500">@{suggestedUser.username}</span>
            </span>
          </Link>
        </li>)}
      </ul>
    </aside>
  </main>;
}
