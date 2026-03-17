const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiResponse<T> {
  status: 'success' | 'error';
  message?: string;
  data?: T;
  token?: string;
}

interface FetchOptions extends RequestInit {
  skipAuth?: boolean;
}

export interface User {
  id: string;
  username: string;
  email: string;
}

export class ApiError extends Error {
  status: number;
  message: string;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.message = message;
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<ApiResponse<T>> {
  const { skipAuth = false, ...fetchOptions } = options;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  };

  const requestOptions: RequestInit = {
    ...fetchOptions,
    headers,
    credentials: 'include',
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, requestOptions);
    
    if (!response.ok) {
      let errorMessage = 'An error occurred';
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch {
        errorMessage = response.statusText || errorMessage;
      }
      
      throw new ApiError(response.status, errorMessage);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new ApiError(0, 'Unable to connect to server. Please check your connection.');
    }
    
    throw new ApiError(500, 'An unexpected error occurred. Please try again.');
  }
}

export const authApi = {
  register: async (username: string, email: string, password: string) => {
    return fetchApi<{ user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password }),
    });
  },

  login: async (email: string, password: string) => {
    return fetchApi<{ user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  logout: async () => {
    return fetchApi<{ message: string }>('/auth/logout', {
      method: 'POST',
    });
  },

  getMe: async () => {
    return fetchApi<{ user: User }>('/auth/me');
  },
};

export interface Task {
  _id: string;
  user: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  createdDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface TasksResponse {
  tasks: Task[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export interface TaskFilters {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const taskApi = {
  createTask: async (title: string, description: string, status: string) => {
    return fetchApi<{ task: Task }>('/tasks', {
      method: 'POST',
      body: JSON.stringify({ title, description, status }),
    });
  },

  getTasks: async (filters: TaskFilters = {}) => {
    const params = new URLSearchParams();
    if (filters.page) params.set('page', filters.page.toString());
    if (filters.limit) params.set('limit', filters.limit.toString());
    if (filters.status) params.set('status', filters.status);
    if (filters.search) params.set('search', filters.search);
    if (filters.sortBy) params.set('sortBy', filters.sortBy);
    if (filters.sortOrder) params.set('sortOrder', filters.sortOrder);

    const queryString = params.toString();
    return fetchApi<TasksResponse>(`/tasks${queryString ? `?${queryString}` : ''}`);
  },

  getTask: async (id: string) => {
    return fetchApi<{ task: Task }>(`/tasks/${id}`);
  },

  updateTask: async (id: string, title: string, description: string, status: string) => {
    return fetchApi<{ task: Task }>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ title, description, status }),
    });
  },

  deleteTask: async (id: string) => {
    return fetchApi<{ message: string }>(`/tasks/${id}`, {
      method: 'DELETE',
    });
  },
};
