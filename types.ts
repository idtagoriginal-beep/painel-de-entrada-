export enum UserRole {
  RESTAURANT = 'RESTAURANT',
  EMPLOYEE = 'EMPLOYEE',
  CLIENT = 'CLIENT'
}

export interface User {
  id: string;
  email?: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  restaurantId?: string; // For employees
}

export interface AuthResponse {
  user: User | null;
  token: string | null;
  redirect?: string; // New field for redirection URL
  error: string | null;
}

export interface LoginCredentials {
  email: string; // Required for all roles now
  password?: string; // Restaurant/Employee
  accessCode?: string; // Client (5 digits)
}