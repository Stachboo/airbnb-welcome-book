export interface Session {
  id: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
}

export interface WifiConfig {
  ssid: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  expiresAt: string;
  sessionId: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface User {
  sessionId: string;
  authenticated: boolean;
}
