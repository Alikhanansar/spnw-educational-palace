const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
).replace(/\/$/, '');

const TOKEN_STORAGE_KEY = 'spnw_admin_token';

export interface ApiResponsePayload<T = unknown> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
  errors?: Array<{ field: string; message: string }>;
}

export class ApiRequestError extends Error {
  statusCode: number;
  errors?: Array<{ field: string; message: string }>;

  constructor(
    message: string,
    statusCode = 500,
    errors?: Array<{ field: string; message: string }>
  ) {
    super(message);
    this.name = 'ApiRequestError';
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export function getStoredAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredAuthToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    // Clear any legacy localStorage token to avoid persistent cross-session storage
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    if (token) {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage access failures
  }
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  timeoutMs?: number;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponsePayload<T>> {
  const { body, headers, timeoutMs = 10000, ...rest } = options;
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  const requestHeaders = new Headers(headers);
  if (!isFormData && body !== undefined && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  const token = getStoredAuthToken();
  if (token && !requestHeaders.has('Authorization')) {
    requestHeaders.set('Authorization', `Bearer ${token}`);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...rest,
      headers: requestHeaders,
      credentials: 'include',
      signal: controller.signal,
      body:
        body === undefined
          ? undefined
          : isFormData
          ? (body as FormData)
          : JSON.stringify(body),
    });

    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json')
      ? await response.json()
      : null;

    if (!response.ok) {
      if (response.status === 401 && endpoint !== '/auth/login') {
        setStoredAuthToken(null);
      }
      throw new ApiRequestError(
        payload?.message || payload?.error || `Request failed (${response.status})`,
        response.status,
        payload?.errors
      );
    }

    return payload as ApiResponsePayload<T>;
  } catch (error) {
    if (error instanceof ApiRequestError) {
      throw error;
    }
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiRequestError('Backend request timed out. Please try again.', 408);
    }
    const rawMessage = error instanceof Error ? error.message : '';
    const isNetworkError =
      error instanceof TypeError ||
      /failed to fetch|networkerror|load failed/i.test(rawMessage);
    throw new ApiRequestError(
      isNetworkError
        ? 'Unable to connect to the backend API server. Please verify the service is running and reachable.'
        : rawMessage || 'Unable to reach backend server.',
      503
    );
  } finally {
    clearTimeout(timer);
  }
}

export { API_BASE_URL };
