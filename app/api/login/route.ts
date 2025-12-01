import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createClient } from '@supabase/supabase-js';
import { UserRole } from '../../../types';
import crypto from 'crypto';

// Initialize Supabase Admin Client
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!; 

const supabase = createClient(SUPABASE_URL || 'https://placeholder.supabase.co', SUPABASE_SERVICE_KEY || 'placeholder');

function hashString(str: string): string {
  // Simple SHA-256 for demo purposes. 
  return crypto.createHash('sha256').update(str).digest('hex');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { role, email, password, accessCode } = body;

    // --- 1. Server-Side Validation ---
    if (!role || !email) {
      return NextResponse.json({ error: 'Role e Email são obrigatórios.' }, { status: 400 });
    }

    let userPayload = null;
    let sessionToken = '';
    const tokenExpiry = 60 * 60 * 24 * 7; // 7 days
    let panelSlug = 'common';

    // === DEMO CREDENTIALS CHECK ===
    const isDemoPassword = password === '123456';
    const isDemoCode = accessCode === '12345';

    // --- 2. Role Specific Logic ---

    // === CLIENTE ===
    if (role === UserRole.CLIENT) {
      panelSlug = 'customer'; // Result: sb-customer-session
      
      // Validate 5 digits
      if (!accessCode || !/^\d{5}$/.test(accessCode)) {
        return NextResponse.json({ error: 'O código deve ter 5 dígitos numéricos.' }, { status: 400 });
      }

      // DEMO BYPASS
      if (isDemoCode) {
        userPayload = { 
          id: 'demo-client-001', 
          email: email, 
          role: UserRole.CLIENT, 
          name: 'Cliente Demo' 
        };
        sessionToken = `client_demo_${Date.now()}`;
      } else {
        // REAL LOGIC
        // Check if customer exists
        const { data: customer, error: fetchError } = await supabase
          .from('customers')
          .select('*')
          .eq('email', email)
          .maybeSingle();

        if (fetchError) {
          console.error('Error fetching customer:', fetchError);
          return NextResponse.json({ error: 'Erro ao buscar cliente.' }, { status: 500 });
        }

        if (customer) {
          // Customer Exists: Validate Code
          if (customer.access_code !== accessCode) {
             return NextResponse.json({ error: 'Código incorreto para este e-mail.' }, { status: 401 });
          }
          userPayload = { ...customer, role: UserRole.CLIENT };
        } else {
          // Customer does NOT exist: CREATE (Auto-Sign Up)
          const { data: newCustomer, error: insertError } = await supabase
            .from('customers')
            .insert([
              { email: email, access_code: accessCode, created_at: new Date() }
            ])
            .select()
            .single();

          if (insertError) {
            console.error('Error creating customer:', insertError);
            return NextResponse.json({ error: 'Erro ao criar conta.' }, { status: 500 });
          }
          userPayload = { ...newCustomer, role: UserRole.CLIENT };
        }
        sessionToken = `client_${userPayload.id}_${Date.now()}`;
      }
    } 
    
    // === RESTAURANTE ===
    else if (role === UserRole.RESTAURANT) {
      panelSlug = 'restaurant'; // Result: sb-restaurant-session
      if (!password) return NextResponse.json({ error: 'Senha obrigatória.' }, { status: 400 });

      // DEMO BYPASS
      if (isDemoPassword) {
        userPayload = { 
          id: 'demo-rest-001', 
          email: email, 
          role: UserRole.RESTAURANT, 
          name: 'Restaurante Demo' 
        };
        sessionToken = `rest_demo_${Date.now()}`;
      } else {
        // Check restaurant_users table
        const { data: restUser, error } = await supabase
          .from('restaurant_users')
          .select('*')
          .eq('email', email)
          .maybeSingle();

        if (error || !restUser) {
          return NextResponse.json({ error: 'Credenciais inválidas.' }, { status: 401 });
        }

        // Verify Hash
        const inputHash = hashString(password);
        if (restUser.password_hash !== inputHash && restUser.password_hash !== password) {
           return NextResponse.json({ error: 'Credenciais inválidas.' }, { status: 401 });
        }

        userPayload = {
          id: restUser.id,
          name: restUser.name || 'Restaurante',
          email: restUser.email,
          role: UserRole.RESTAURANT
        };
        sessionToken = `rest_${restUser.id}_${Date.now()}`;
      }
    } 
    
    // === FUNCIONÁRIO ===
    else if (role === UserRole.EMPLOYEE) {
      panelSlug = 'employee'; // Result: sb-employee-session
      if (!password) return NextResponse.json({ error: 'Senha obrigatória.' }, { status: 400 });

      // DEMO BYPASS
      if (isDemoPassword) {
        userPayload = { 
          id: 'demo-emp-001', 
          email: email, 
          role: UserRole.EMPLOYEE, 
          name: 'Funcionário Demo',
          restaurantId: 'demo-rest-001'
        };
        sessionToken = `emp_demo_${Date.now()}`;
      } else {
        // Check employees table
        const { data: employee, error } = await supabase
          .from('employees')
          .select('*')
          .eq('email', email)
          .maybeSingle();

        if (error || !employee) {
          return NextResponse.json({ error: 'Funcionário não encontrado.' }, { status: 401 });
        }

        // Verify Hash
        const inputHash = hashString(password);
        if (employee.password_hash !== inputHash && employee.password_hash !== password) {
           return NextResponse.json({ error: 'Senha incorreta.' }, { status: 401 });
        }

        userPayload = {
          id: employee.id,
          name: employee.name || 'Funcionário',
          email: employee.email,
          restaurantId: employee.restaurant_id,
          role: UserRole.EMPLOYEE
        };
        sessionToken = `emp_${employee.id}_${Date.now()}`;
      }
    }

    // --- 3. Secure Cookie ---
    const cookieStore = await cookies();
    const cookieName = `sb-${panelSlug}-session`;
    
    cookieStore.set({
      name: cookieName,
      value: sessionToken,
      httpOnly: true,
      secure: true, // Forcing secure
      path: '/',
      sameSite: 'strict',
      maxAge: tokenExpiry // 7 days
    });

    // --- 4. Return Standardized JSON ---
    const redirectUrl = `/${panelSlug}/dashboard`;

    return NextResponse.json({
      success: true,
      redirect: redirectUrl,
      user: userPayload 
    });

  } catch (err: any) {
    console.error('API Logic Error:', err);
    return NextResponse.json({ error: 'Erro interno de servidor.' }, { status: 500 });
  }
}