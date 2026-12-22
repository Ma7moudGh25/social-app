import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { GetSinglePostApi } from './GetSinglePostApi';
import { UpdatePostApi } from './UpdatePostApi';

export default function UpdatePostCom() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [body, setBody] = useState<string | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [imgPreview, setImgPreview] = useState('');

  const { data: post, isLoading, isError } = useQuery({
    queryKey: ['updatePost', id],
    queryFn: () => GetSinglePostApi(id!),
    enabled: Boolean(id),
  });

  const updateMutation = useMutation({
    mutationFn: (formData: FormData) => UpdatePostApi(formData, id!),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['feed'] }),
        queryClient.invalidateQueries({ queryKey: ['updatePost', id] }),
      ]);
      navigate('/');
    },
  });

  function getImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(file);
    setImgPreview(URL.createObjectURL(file));
    e.target.value = '';
  }

  function clearImage() {
    setImage(null);
    setImgPreview('');
  }

  function cancel() {
    setBody(post?.body ?? '');
    clearImage();
  }

  function updatePost() {
    if (!id) return;
    const formData = new FormData();
    formData.append('body', body ?? post?.body ?? '');
    if (image) formData.append('image', image);
    updateMutation.mutate(formData);
  }

  if (isLoading) return <p className="p-6 text-center">Loading post…</p>;
  if (isError || !post) return <p className="p-6 text-center">Could not load this post.</p>;

  return (
    <div>
      <div className="heading m-5 text-center text-2xl font-bold text-gray-800">Update Post</div>
      <div className="editor mx-auto flex w-10/12 max-w-2xl flex-col border border-gray-300 p-4 text-gray-800 shadow-lg">
        <input
          onChange={(e) => setBody(e.target.value)}
          value={body ?? post.body ?? ''}
          className="title mb-4 border border-gray-300 bg-gray-100 p-2 outline-none"
          spellCheck={false}
          placeholder="Write your post"
          type="text"
        />
        <div className="m-2 flex text-gray-500">
          {(imgPreview || post.image) && (
            <div className="relative">
              <button type="button" onClick={clearImage} aria-label="Remove image" className="absolute right-2 top-2 rounded bg-black/60 px-2 text-white">×</button>
              <img className="max-h-80 w-full object-contain" src={imgPreview || post.image} />
            </div>
          )}
          <input type="file" accept="image/*" onChange={getImage} id="updatePostImage" className="hidden" />
          <label htmlFor="updatePostImage" className="cursor-pointer" aria-label="Choose image">Attach image</label>
        </div>
        {updateMutation.isError && <p role="alert" className="text-sm text-red-600">Could not update the post. Please try again.</p>}
        <div className="flex">
          <button type="button" className="ml-auto border border-gray-300 p-1 px-4 font-semibold text-gray-500" onClick={cancel}>Cancel</button>
          <button type="button" disabled={updateMutation.isPending} className="ml-2 border border-indigo-500 bg-indigo-500 p-1 px-4 font-semibold text-white disabled:opacity-60" onClick={updatePost}>
            {updateMutation.isPending ? 'Updating…' : 'Update'}
          </button>
        </div>
      </div>
    </div>
  );
}
