import axios from 'axios';

export type NotificationItem = {
  _id?: string;
  id?: string;
  message?: string;
  text?: string;
  body?: string;
  type?: string;
  createdAt?: string;
  isRead?: boolean;
  read?: boolean;
  sender?: { name?: string; photo?: string };
  user?: { name?: string; photo?: string };
  actor?: { name?: string; photo?: string };
  [key: string]: unknown;
};

export async function GetNotificationsApi(): Promise<NotificationItem[]> {
  const token = localStorage.getItem('PersonToken');
  if (!token) throw new Error('You must be signed in to view notifications.');

  const { data } = await axios.get('https://route-posts.routemisr.com/notifications', {
    headers: { Authorization: `Bearer ${token}` },
  });

  const notifications = data?.data?.notifications ?? data?.notifications ?? data?.data;
  if (Array.isArray(notifications)) return notifications as NotificationItem[];
  return [];
}

export async function GetUnreadNotificationsCountApi(): Promise<number> {
  const token = localStorage.getItem('PersonToken');
  if (!token) throw new Error('You must be signed in to view notifications.');

  const { data } = await axios.get('https://route-posts.routemisr.com/notifications/unread-count', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return Number(data?.data?.unreadCount ?? data?.unreadCount ?? 0);
}

export async function MarkNotificationAsReadApi(notificationId: string) {
  const token = localStorage.getItem('PersonToken');
  if (!token) throw new Error('You must be signed in to update notifications.');

  const { data } = await axios.patch(
    `https://route-posts.routemisr.com/notifications/${notificationId}/read`,
    undefined,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return data;
}

export async function MarkAllNotificationsAsReadApi() {
  const token = localStorage.getItem('PersonToken');
  if (!token) throw new Error('You must be signed in to update notifications.');

  const { data } = await axios.patch(
    'https://route-posts.routemisr.com/notifications/read-all',
    undefined,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return data;
}
