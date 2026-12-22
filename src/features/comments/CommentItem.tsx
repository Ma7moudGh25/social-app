import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { type Comment } from './CommentTypes';
import { DeleteCommentApi } from './DeleteCommentApi';
import { UpdateCommentApi } from './UpdateCommentApi';
import { DecodeFun } from '../../components/DecodeFun';

export default function CommentItem({ comment, postId, onCommentsChanged }: { comment: Comment; postId: string; onCommentsChanged: () => Promise<void> }) {
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(comment.content);
  const canManage = comment.commentCreator?._id === DecodeFun();

  const deleteMutation = useMutation({ mutationFn: () => DeleteCommentApi(postId, comment._id), onSuccess: onCommentsChanged });
  const updateMutation = useMutation({
    mutationFn: () => UpdateCommentApi(postId, comment._id, content),
    onSuccess: async () => { await onCommentsChanged(); setEditing(false); },
  });

  return (
    <article className="mb-4 rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <img src={comment.commentCreator?.photo} className="h-10 w-10 shrink-0 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-semibold">{comment.commentCreator?.name}</p>
              <time className="text-xs text-gray-400">{new Date(comment.createdAt).toLocaleString()}</time>
            </div>
            {canManage && !editing && <div className="flex shrink-0 gap-3 text-sm">
              <button type="button" onClick={() => setEditing(true)} className="text-indigo-600">Edit</button>
              <button type="button" disabled={deleteMutation.isPending} onClick={() => deleteMutation.mutate()} className="text-red-600">{deleteMutation.isPending ? 'Deleting…' : 'Delete'}</button>
            </div>}
          </div>
          {editing ? <div className="mt-3">
            <textarea value={content} onChange={(event) => setContent(event.target.value)} className="w-full rounded border p-2" aria-label="Edit comment" />
            <div className="mt-2 flex justify-end gap-2">
              <button type="button" onClick={() => { setContent(comment.content); setEditing(false); }} className="rounded border px-3 py-1">Cancel</button>
              <button type="button" disabled={!content.trim() || updateMutation.isPending} onClick={() => updateMutation.mutate()} className="rounded bg-indigo-600 px-3 py-1 text-white">{updateMutation.isPending ? 'Saving…' : 'Save'}</button>
            </div>
          </div> : <p className="mt-2 whitespace-pre-wrap text-gray-700">{comment.content}</p>}
          {(deleteMutation.isError || updateMutation.isError) && <p role="alert" className="mt-2 text-sm text-red-600">Could not save that change. Please try again.</p>}
        </div>
      </div>
    </article>
  );
}
