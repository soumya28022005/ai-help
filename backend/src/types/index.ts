export type AppRole = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR' | 'JOURNALIST' | 'USER';

export interface AuthRequestUser {
  id: string;
  role: AppRole;
  email: string;
  name: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthRequestUser;
    }
  }
}

export interface PaginationResult {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  statusCode?: number;
}
