import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { CreateCommentApi } from './CreateCommentApi';

export default function CreateCommentCom({ postId, onCommentsChanged }: { postId: string; onCommentsChanged: () => Promise<void> }) {
  const [body, setBody] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imgPreview, setImgPreview] = useState('');
  const mutation = useMutation({
    mutationFn: (formData: FormData) => CreateCommentApi(formData, postId),
    onSuccess: async () => {
      setBody(''); setImage(null); setImgPreview('');
      await onCommentsChanged();
    },
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!body.trim() && !image) return;
    const formData = new FormData();
    if (body.trim()) formData.append('content', body.trim());
    if (image) formData.append('image', image);
    mutation.mutate(formData);
  }

  return <form onSubmit={submit} className="w-full rounded-lg bg-white px-4 py-2 shadow-sm">
    <div className="flex gap-2">
      <input value={body} onChange={(event) => setBody(event.target.value)} className="min-w-0 flex-1 rounded border border-gray-300 px-3 py-2" name="content" placeholder="Type your comment" aria-label="Comment" />
      <label className="cursor-pointer self-center text-sm text-indigo-600">Photo<input type="file" accept="image/*" className="hidden" onChange={(event) => {
        const file = event.target.files?.[0];
        if (file) { setImage(file); setImgPreview(URL.createObjectURL(file)); }
        event.target.value = '';
      }} /></label>
      <button type="submit" disabled={mutation.isPending || (!body.trim() && !image)} className="rounded bg-indigo-600 px-3 py-1 text-sm text-white disabled:opacity-50">{mutation.isPending ? 'Posting…' : 'Post'}</button>
    </div>
    {imgPreview && <div className="relative mt-2 inline-block"><img src={imgPreview} className="max-h-32 rounded" /><button type="button" onClick={() => { setImage(null); setImgPreview(''); }} className="absolute right-1 top-1 rounded bg-black/60 px-2 text-white" aria-label="Remove image">×</button></div>}
    {mutation.isError && <p role="alert" className="text-sm text-red-600">Could not post comment. Please try again.</p>}
  </form>;
}
