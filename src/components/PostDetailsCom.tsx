import { timeAgo } from './ConvertDate.tsx';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import CommentItemApi from '../features/comments/CommentItemApi';
import CreateCommentCom from '../features/comments/CreateCommentCom';
import CommentItem from '../features/comments/CommentItem';
import { useNavigate,useParams } from 'react-router-dom';
import { DecodeFun } from './DecodeFun';
import DropDownCom from './DropDownCom';
import { LikePostApi } from './LikePostApi';
import { type Root } from '../features/FeedDataTypes';
import { GetSinglePostApi } from "./GetSinglePostApi.tsx";
export default function PostDetailsCom() {
  const {id}=useParams();
  const { data: post } = useQuery({
    queryKey: ['postDetails', id],
    queryFn: () => GetSinglePostApi(id!)
    
  });
  const queryClient = useQueryClient();
    const currentUserId = DecodeFun();
    const isLiked = post?.likes?.includes(currentUserId) ?? false;
    const likeCount = post?.likesCount ?? post?.likes?.length ?? 0;
    const likeMutation = useMutation({
      mutationFn: () => LikePostApi(id!),
      onMutate: async () => {
        await queryClient.cancelQueries({ queryKey: ['postDetails'] });
        const previousFeed = queryClient.getQueryData<Root>(['feed']);
        queryClient.setQueryData<Root>(['feed'], (feed) => feed && ({
          ...feed,
          data: {
            ...feed.data,
            posts: feed.data.posts.map((item) => item._id !== post?._id ? item : {
              ...item,
              likes: isLiked ? item?.likes?.filter((id) => id !== currentUserId) : [...item.likes, currentUserId],
              likesCount: Math.max(0, (item.likesCount ?? item.likes.length) + (isLiked ? -1 : 1)),
            }),
          },
        }));
        return { previousFeed };
      },
      onError: (_error, _variables, context) => {
        if (context?.previousFeed) queryClient.setQueryData(['postDetails'], context.previousFeed);
      },
      onSettled: () => queryClient.invalidateQueries({ queryKey: ['postDetails'] }),
    });
    const refreshCommentsAndCount = async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['comments', id] }),
        queryClient.invalidateQueries({ queryKey: ['postDetails'] }),
      ]);
    };
    const { data } = useQuery({
        queryKey: ['comments', id],
        queryFn: ()=>CommentItemApi(id!),
        select(data){
          return data?.data?.comments;
        },
        
        
        
      });
  
      console.log(data);
      const navigate=useNavigate();
      function getProfileLink(){
      navigate(`/profile/${post?.user?._id}`)
       
      }
  return (
     <>
        
    
      <div className="mx-auto bg-white border border-transparent sm:yt-light-border rounded-none sm:rounded-xl shadow-sm w-full self-center md:w-1/2">
      <div className="p-3 sm:p-4">
        {/* Post Header */}
        <div className="flex justify-between items-start mb-3">
          <div onClick={getProfileLink} className="flex items-center space-x-3">
            <img className="w-10 h-10 rounded-full object-cover " src={post?.user?.photo} />
            <div className="text-sm min-w-0">
              <div className="flex items-center space-x-1">
                <a href="#" className="font-medium text-yt-light-text-primary dark:text-yt-dark-text-primary hover:underline truncate">
                  {post?.user?.name}
                </a>
                <svg className="w-3.5 h-3.5 yt-verified-badge" fill="currentColor" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-xs text-yt-light-text-secondary dark:text-yt-dark-text-secondary">
                {post ? timeAgo(post.createdAt) : ''}
              </p>
            </div>
          </div>
              {post?.user?._id === DecodeFun() && <DropDownCom id={id!}/>}
          
        </div>
        {/* Post Content */}
        <div className="text-sm text-yt-light-text-primary dark:text-yt-dark-text-primary mb-3 whitespace-pre-wrap">
          <p>{post?.body}</p>
        </div>
        {/* Media (Optional - Example Image) */}
        <div className="mb-3 rounded-lg overflow-hidden">
          <img src={post?.image} className="w-full object-cover" />
        </div>
        {/* Action Bar */}
        <div className="flex items-center space-x-4 text-yt-light-text-secondary dark:text-yt-dark-text-secondary">
          <div className="flex items-center space-x-1">
            <button
              type="button"
              aria-label={isLiked ? 'Unlike this post' : 'Like this post'}
              aria-pressed={isLiked}
              disabled={likeMutation.isPending}
              onClick={() => likeMutation.mutate()}
              className={`rounded-full p-1.5 transition-colors disabled:opacity-60 ${isLiked ? 'text-blue-600' : 'text-yt-light-text-secondary hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 10v10H4V10h3Zm0 0 5-7c1.5 0 2.5 1.2 2 2.7L13 10h5.2a2 2 0 0 1 2 2.4l-1.5 6A2 2 0 0 1 16.8 20H7" />
              </svg>
            </button>
            <span className="text-xs font-medium">{likeCount}</span>
          </div>
          <button  aria-label="View comments" className="flex items-center space-x-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1.5 px-2">
            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>
            <span className="text-xs font-medium">{post?.commentsCount}</span>
          </button>
          <button aria-label="Share this post" className="hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1.5 ml-auto">
            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" /></svg>
          </button>
        </div>
        {/* Add Comment Section */}
        <div className="mt-4 pt-3 border-t yt-light-border dark:yt-dark-border flex items-center space-x-3">
          <img className="w-8 h-8 rounded-full object-cover" src={post?.topComment?.commentCreator?.photo} />
          <div className="text-sm text-yt-light-text-secondary dark:text-yt-dark-text-secondary cursor-text">
            <CreateCommentCom postId={id!} onCommentsChanged={refreshCommentsAndCount} />
            
            {data?.map(comment=><CommentItem key={comment._id} comment={comment} postId={id!} onCommentsChanged={refreshCommentsAndCount}></CommentItem>)}
          </div>
        </div>
      </div>
    </div>
    
    </>
  )
}

