import { AuthResponse, WifiConfig, Session, ApiResponse, User } from '@/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

class ApiService {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('token');
  }

  private async fetch<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Une erreur est survenue');
    }

    return data;
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  // Auth
  async verifyTokenOrPin(token?: string, pin?: string): Promise<AuthResponse> {
    const response = await this.fetch<AuthResponse>('/api/auth/verify', {
      method: 'POST',
      body: JSON.stringify({ token, pin }),
    });
    if (response.data) {
      this.setToken(response.data.token);
    }
    return response.data!;
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.fetch<User>('/api/me');
    return response.data!;
  }

  // Config
  async getWifiConfig(): Promise<WifiConfig> {
    const response = await this.fetch<WifiConfig>('/api/config/wifi');
    return response.data!;
  }

  // Admin
  async generateSession(startDate: string, endDate: string, adminKey: string): Promise<{
    sessionId: string;
    magicLink: string;
    pinCode: string;
    startDate: string;
    endDate: string;
    expiresAt: string;
  }> {
    const response = await this.fetch<any>('/api/admin/generate', {
      method: 'POST',
      headers: { 'x-admin-key': adminKey },
      body: JSON.stringify({ startDate, endDate }),
    });
    return response.data!;
  }

  async getSessions(adminKey: string): Promise<Session[]> {
    const response = await this.fetch<Session[]>('/api/admin/sessions', {
      headers: { 'x-admin-key': adminKey },
    });
    return response.data!;
  }

  async deleteSession(id: string, adminKey: string): Promise<void> {
    await this.fetch(`/api/admin/sessions/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-key': adminKey },
    });
  }
}

export const api = new ApiService();
