import { UserRole, AuthResponse, LoginCredentials } from '../types';

// Set to TRUE to simulate the API call (Mock Mode)
const MOCK_MODE = true;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const loginUser = async (role: UserRole, credentials: LoginCredentials): Promise<AuthResponse> => {
  
  // ---------------------------------------------------------
  // MOCK IMPLEMENTATION (Simulates the Server-Side Logic)
  // ---------------------------------------------------------
  if (MOCK_MODE) {
    await delay(1000); // Simulate network latency

    let mockUser = null;
    let redirectUrl = '';

    // CLIENT: Autenticar na tabela customers (validar email + code)
    if (role === UserRole.CLIENT) {
      if (!credentials.email) {
        return { user: null, token: null, error: 'Email é obrigatório.' };
      }
      if (!credentials.accessCode || credentials.accessCode.length !== 5) {
         return { user: null, token: null, error: 'O código deve conter 5 dígitos.' };
      }

      // Simulate auto-create or login
      mockUser = {
        id: 'client-123',
        name: 'Cliente Mock',
        email: credentials.email,
        role: UserRole.CLIENT,
        avatarUrl: 'https://picsum.photos/200'
      };
      redirectUrl = '/customer/dashboard';
    }

    // RESTAURANT: Autenticar na tabela restaurant_users
    if (role === UserRole.RESTAURANT) {
      if (credentials.email === 'admin@restaurante.com' && credentials.password === 'admin') {
        mockUser = {
          id: 'rest-123',
          name: 'Restaurante Saboroso',
          email: credentials.email,
          role: UserRole.RESTAURANT,
          avatarUrl: 'https://picsum.photos/201'
        };
        redirectUrl = '/restaurant/dashboard';
      } else {
        return { user: null, token: null, error: 'Credenciais inválidas na tabela restaurant_users.' };
      }
    }

    // EMPLOYEE: Autenticar na tabela employees
    if (role === UserRole.EMPLOYEE) {
      if (credentials.email === 'func@restaurante.com' && credentials.password === 'func') {
        mockUser = {
          id: 'emp-123',
          name: 'João Garçom',
          email: credentials.email,
          restaurantId: 'rest-123',
          role: UserRole.EMPLOYEE,
          avatarUrl: 'https://picsum.photos/202'
        };
        redirectUrl = '/employee/dashboard';
      } else {
        return { user: null, token: null, error: 'Credenciais inválidas na tabela employees.' };
      }
    }

    if (mockUser) {
      return {
        user: mockUser,
        token: 'mock-token-http-only',
        redirect: redirectUrl,
        error: null
      };
    }
  }

  // ---------------------------------------------------------
  // REAL NEXT.JS API CALL
  // ---------------------------------------------------------
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        role,
        ...credentials
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return { 
        user: null, 
        token: null, 
        error: data.error || 'Falha na autenticação.' 
      };
    }

    // Map standardized JSON response { success, redirect, user } to AuthResponse
    return {
      user: data.user,      // user is returned in body for immediate SPA state update
      token: null,          // token is now in httpOnly cookie
      redirect: data.redirect,
      error: null
    };

  } catch (err: any) {
    console.error('Login Error:', err);
    return { user: null, token: null, error: 'Erro de conexão com o servidor.' };
  }
};