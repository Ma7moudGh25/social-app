import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { GetNotificationsApi, MarkAllNotificationsAsReadApi, MarkNotificationAsReadApi, type NotificationItem } from './NotificationsApi';

function notificationText(item: NotificationItem) {
  const actor = item.actor?.name ?? item.sender?.name ?? item.user?.name;
  const message = item.message ?? item.text ?? item.body ?? item.content;
  if (typeof message === 'string') return message;
  if (actor) return `${actor} sent you a notification.`;
  return 'You have a new notification.';
}

function notificationIsRead(item: NotificationItem) {
  return item.isRead === true || item.read === true;
}

export default function NotificationsPage() {
  const queryClient = useQueryClient();
  const { data: notifications = [], isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['notifications'],
    queryFn: GetNotificationsApi,
  });
  const markReadMutation = useMutation({
    mutationFn: MarkNotificationAsReadApi,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
  const markAllReadMutation = useMutation({
    mutationFn: MarkAllNotificationsAsReadApi,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const unreadCount = notifications.filter((item) => !notificationIsRead(item)).length;

  return <main className="mx-auto my-8 w-11/12 max-w-3xl rounded-xl bg-white p-5 shadow-sm sm:p-7">
    <header className="mb-6 flex items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
        <p className="mt-1 text-sm text-gray-500">{unreadCount} unread</p>
      </div>
      <div className="flex flex-wrap justify-end gap-2">
        <button type="button" onClick={() => markAllReadMutation.mutate()} disabled={unreadCount === 0 || markAllReadMutation.isPending} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700 disabled:opacity-50">
          {markAllReadMutation.isPending ? 'Marking…' : 'Mark all as read'}
        </button>
        <button type="button" onClick={() => void refetch()} disabled={isFetching} className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-60">
          {isFetching ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>
    </header>

    {isLoading && <p className="py-10 text-center text-gray-500">Loading notifications…</p>}
    {isError && <section role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
      <p>{error instanceof Error ? error.message : 'Could not load notifications.'}</p>
      <button type="button" onClick={() => void refetch()} className="mt-2 font-semibold underline">Try again</button>
    </section>}
    {!isLoading && !isError && notifications.length === 0 && <div className="py-12 text-center">
      <p className="text-lg font-medium text-gray-700">You’re all caught up</p>
      <p className="mt-1 text-sm text-gray-500">New activity will appear here.</p>
    </div>}

    {!isLoading && !isError && notifications.length > 0 && <ul className="divide-y divide-gray-100">
      {notifications.map((item, index) => {
        const id = item._id ?? item.id ?? `${item.createdAt ?? 'notification'}-${index}`;
        const actor = item.actor ?? item.sender ?? item.user;
        const read = notificationIsRead(item);
        const createdAt = item.createdAt ? new Date(item.createdAt) : null;
        return <li key={id} className={`flex gap-3 py-4 ${read ? '' : 'bg-indigo-50/60'}`}>
          {actor?.photo
            ? <img src={actor.photo} className="h-11 w-11 rounded-full object-cover" />
            : <div aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg text-indigo-700">🔔</div>}
          <div className="min-w-0 flex-1">
            <p className="text-sm text-gray-800">{notificationText(item)}</p>
            <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
              {createdAt && !Number.isNaN(createdAt.getTime()) && <time dateTime={createdAt.toISOString()}>{createdAt.toLocaleString()}</time>}
              {item.type && <span className="capitalize">{item.type}</span>}
            </div>
          </div>
          {!read && (item._id || item.id) && <button
            type="button"
            onClick={() => markReadMutation.mutate((item._id ?? item.id)!)}
            disabled={markReadMutation.isPending}
            className="shrink-0 self-center rounded-md border border-indigo-200 px-3 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"
          >
            Mark as read
          </button>}
          {!read && <span aria-label="Unread" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-600" />}
        </li>;
      })}
    </ul>}
    {markReadMutation.isError && <p role="alert" className="mt-4 text-sm text-red-600">
      {markReadMutation.error instanceof Error ? markReadMutation.error.message : 'Could not mark this notification as read.'}
    </p>}
    {markAllReadMutation.isError && <p role="alert" className="mt-4 text-sm text-red-600">
      {markAllReadMutation.error instanceof Error ? markAllReadMutation.error.message : 'Could not mark all notifications as read.'}
    </p>}
  </main>;
}
