// src/auth/authTypes.ts
export interface AuthUser {
    id: number;
    email: string;
    displayName: string;
    roles: string[];
  }
  
  export interface AuthState {
    user: AuthUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
  }
  