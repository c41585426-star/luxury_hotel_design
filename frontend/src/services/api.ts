const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(
  /\/+$/,
  ''
);

const TOKEN_STORAGE_KEY = 'haveli_auth_token';

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage restriction
  }
}

export class ApiError extends Error {
  status: number;
  details?: Array<{ field: string; message: string }>;

  constructor(
    message: string,
    status: number,
    details?: Array<{ field: string; message: string }>
  ) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiError(
      data.message || `Request failed with status ${response.status}`,
      response.status,
      data.details
    );
  }
  return data as T;
}

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'guest' | 'concierge';
  createdAt?: string;
}

export type TaskStatus = 'pending' | 'in_progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskCategory = 'itinerary' | 'concierge' | 'dining' | 'wellness' | 'general';

export interface StayTask {
  _id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookingRecord {
  _id: string;
  title: string;
  subtitle?: string;
  rate?: string;
  guestName: string;
  contact: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  status: string;
  createdAt: string;
}

export interface DiningReservationRecord {
  _id: string;
  venue: string;
  date: string;
  time: string;
  partySize: string;
  seatingPreference: string;
  guestName: string;
  status: string;
  createdAt: string;
}

export interface EnquiryRecord {
  _id: string;
  source: string;
  guestName: string;
  interest: string;
  preferredDate?: string;
  notes?: string;
  status: string;
  createdAt: string;
}

export const api = {
  auth: {
    register: (payload: { name: string; email: string; password: string; phone?: string }) =>
      request<{ success: boolean; token: string; user: UserProfile }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    login: (payload: { email: string; password: string }) =>
      request<{ success: boolean; token: string; user: UserProfile }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    me: () => request<{ success: boolean; user: UserProfile }>('/auth/me'),
  },

  tasks: {
    list: (params?: { status?: string; category?: string }) => {
      const qs = new URLSearchParams();
      if (params?.status && params.status !== 'all') qs.set('status', params.status);
      if (params?.category && params.category !== 'all') qs.set('category', params.category);
      const query = qs.toString();
      return request<{ success: boolean; count: number; tasks: StayTask[] }>(
        `/tasks${query ? `?${query}` : ''}`
      );
    },
    create: (payload: {
      title: string;
      description?: string;
      category?: TaskCategory;
      priority?: TaskPriority;
      dueDate?: string;
    }) =>
      request<{ success: boolean; task: StayTask }>('/tasks', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    update: (
      id: string,
      payload: Partial<{
        title: string;
        description: string;
        category: TaskCategory;
        priority: TaskPriority;
        status: TaskStatus;
        dueDate: string;
      }>
    ) =>
      request<{ success: boolean; task: StayTask }>(`/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      }),
    remove: (id: string) =>
      request<{ success: boolean; message: string }>(`/tasks/${id}`, {
        method: 'DELETE',
      }),
  },

  hotel: {
    getRooms: (category?: string) => {
      const qs = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
      return request<{ success: boolean; count: number; rooms: unknown[] }>(`/rooms${qs}`);
    },
    getDiningVenues: (category?: string) => {
      const qs = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
      return request<{ success: boolean; count: number; venues: unknown[] }>(
        `/dining/venues${qs}`
      );
    },
    getCulinaryExperiences: () =>
      request<{ success: boolean; count: number; experiences: unknown[] }>('/dining/experiences'),
    getOverviewContent: () =>
      request<{ success: boolean; content: Record<string, unknown> }>('/hotel/overview'),
  },

  bookings: {
    create: (payload: {
      title: string;
      subtitle?: string;
      rate?: string;
      guestName: string;
      contact: string;
      checkIn: string;
      checkOut: string;
      guests?: string;
    }) =>
      request<{ success: boolean; booking: BookingRecord }>('/bookings', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    listMine: () =>
      request<{ success: boolean; count: number; bookings: BookingRecord[] }>('/bookings'),
    cancel: (id: string) =>
      request<{ success: boolean; message: string }>(`/bookings/${id}`, {
        method: 'DELETE',
      }),
  },

  diningReservations: {
    create: (payload: {
      venue: string;
      date: string;
      time: string;
      partySize: string;
      seatingPreference?: string;
      guestName: string;
    }) =>
      request<{ success: boolean; reservation: DiningReservationRecord }>('/dining/reservations', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    listMine: () =>
      request<{ success: boolean; count: number; reservations: DiningReservationRecord[] }>(
        '/dining/reservations'
      ),
  },

  enquiries: {
    create: (payload: {
      source: 'experiences' | 'overview';
      guestName: string;
      contact?: string;
      email?: string;
      phone?: string;
      interest?: string;
      preferredDate?: string;
      checkIn?: string;
      checkOut?: string;
      roomPreference?: string;
      notes?: string;
    }) =>
      request<{ success: boolean; enquiry: EnquiryRecord }>('/enquiries', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    listMine: () =>
      request<{ success: boolean; count: number; enquiries: EnquiryRecord[] }>('/enquiries'),
  },
};
