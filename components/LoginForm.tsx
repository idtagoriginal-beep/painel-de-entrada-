import React, { useState, useEffect } from 'react';
import { UserRole, LoginCredentials } from '../types';
import { Input } from './ui/Input';
import { loginUser } from '../services/authService';

interface LoginFormProps {
  role: UserRole;
  onBack: () => void;
  onSuccess: (user: any) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ role, onBack, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
    accessCode: ''
  });

  // Auto-fill demo credentials based on role
  useEffect(() => {
    if (role === UserRole.RESTAURANT) {
      setCredentials({ 
        email: 'admin@restaurante.com', 
        password: '123456', 
        accessCode: '' 
      });
    } else if (role === UserRole.EMPLOYEE) {
      setCredentials({ 
        email: 'func@restaurante.com', 
        password: '123456', 
        accessCode: '' 
      });
    } else if (role === UserRole.CLIENT) {
      setCredentials({ 
        email: 'cliente@teste.com', 
        password: '', 
        accessCode: '12345' 
      });
    } else {
      setCredentials({ email: '', password: '', accessCode: '' });
    }
  }, [role]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!credentials.email) {
        throw new Error('O e-mail é obrigatório.');
      }

      if (role === UserRole.CLIENT) {
        if (!credentials.accessCode || credentials.accessCode.length !== 5) {
          throw new Error('O código deve ter exatamente 5 dígitos.');
        }
      } else {
        if (!credentials.password) {
          throw new Error('A senha é obrigatória.');
        }
      }

      const response = await loginUser(role, credentials);

      if (response.error) {
        throw new Error(response.error);
      }

      if (response.user) {
        onSuccess(response.user);
      }
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro ao tentar entrar.');
    } finally {
      setLoading(false);
    }
  };

  const getRoleInfo = () => {
    switch(role) {
      case UserRole.RESTAURANT: 
        return { title: 'Portal do Parceiro', subtitle: 'Acesso Administrativo', color: 'text-brand-500' };
      case UserRole.EMPLOYEE: 
        return { title: 'Área do Colaborador', subtitle: 'Acesso Operacional', color: 'text-slate-900' };
      case UserRole.CLIENT: 
        return { title: 'Bem-vindo(a)', subtitle: 'Acesso Cliente', color: 'text-brand-600' };
      default: 
        return { title: 'Login', subtitle: 'Autenticação', color: 'text-slate-900' };
    }
  };

  const info = getRoleInfo();

  return (
    <div className="w-full max-w-md mx-auto relative z-10">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center text-sm font-medium text-slate-400 hover:text-white transition-colors group"
      >
        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-brand-500 transition-colors">
          <svg className="w-4 h-4 text-slate-300 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </div>
        Voltar para seleção
      </button>

      <div className="bg-white rounded-3xl shadow-premium overflow-hidden">
        <div className="p-8 md:p-10">
          <div className="mb-8">
            <span className={`text-xs font-bold uppercase tracking-widest ${info.color} mb-2 block`}>
              {info.subtitle}
            </span>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{info.title}</h2>
            <div className="h-1 w-12 bg-brand-500 mt-4 rounded-full"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm flex items-start animate-fadeIn">
                <svg className="w-5 h-5 mr-3 flex-shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                {error}
              </div>
            )}

            <Input
              label="E-mail Corporativo / Pessoal"
              name="email"
              type="email"
              placeholder={role === UserRole.RESTAURANT ? "admin@restaurante.com" : "seu.email@exemplo.com"}
              value={credentials.email}
              onChange={handleChange}
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              }
            />

            {role === UserRole.CLIENT ? (
              <Input
                label="Código de Acesso (5 dígitos)"
                name="accessCode"
                type="text"
                maxLength={5}
                placeholder="• • • • •"
                className="tracking-[0.5em] font-mono text-center text-xl"
                value={credentials.accessCode}
                onChange={(e) => {
                  if (/^\d*$/.test(e.target.value)) {
                    handleChange(e);
                  }
                }}
              />
            ) : (
              <>
                <Input
                  label="Senha"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={credentials.password}
                  onChange={handleChange}
                  icon={
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  }
                />
                <div className="flex justify-end -mt-2">
                  <a href="#" className="text-xs font-semibold text-slate-500 hover:text-brand-600 transition-colors">
                    Esqueceu a senha?
                  </a>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`
                w-full py-4 px-6 rounded-xl text-white font-bold text-base shadow-lg
                transition-all duration-300 transform
                ${loading 
                  ? 'bg-slate-800 cursor-not-allowed opacity-80' 
                  : 'bg-slate-900 hover:bg-black hover:shadow-xl hover:-translate-y-1 hover:shadow-brand-500/20 active:translate-y-0'}
              `}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Autenticando...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                   {role === UserRole.CLIENT ? 'Acessar Comanda' : 'Entrar no Sistema'}
                   <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                   </svg>
                </span>
              )}
            </button>
          </form>
        </div>
        
        {/* Footer of the card */}
        <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500 font-medium">
          <span>IDfood Secure System</span>
          <span className="flex items-center text-brand-600 bg-brand-50 px-2 py-1 rounded border border-brand-100">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mr-2 animate-pulse"></span>
            Demo Mode
          </span>
        </div>
      </div>
    </div>
  );
};