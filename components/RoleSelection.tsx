import React from 'react';
import { UserRole } from '../types';

interface RoleSelectionProps {
  onSelect: (role: UserRole) => void;
}

export const RoleSelection: React.FC<RoleSelectionProps> = ({ onSelect }) => {
  const roles = [
    {
      id: UserRole.RESTAURANT,
      title: 'Restaurante',
      subtitle: 'Administração',
      description: 'Gerencie cardápios, fluxo de caixa e relatórios.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      activeColor: 'text-brand-500',
      bgHover: 'group-hover:bg-brand-500',
      textHover: 'group-hover:text-white'
    },
    {
      id: UserRole.EMPLOYEE,
      title: 'Funcionário',
      subtitle: 'Operacional',
      description: 'Acesse pedidos, gestão de mesas e fila.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      activeColor: 'text-slate-700',
      bgHover: 'group-hover:bg-slate-900',
      textHover: 'group-hover:text-white'
    },
    {
      id: UserRole.CLIENT,
      title: 'Cliente',
      subtitle: 'Autoatendimento',
      description: 'Acompanhe pedidos e realize pagamentos.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.2-2.85.567-4.167" />
        </svg>
      ),
      activeColor: 'text-brand-600',
      bgHover: 'group-hover:bg-brand-600',
      textHover: 'group-hover:text-white'
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-6">
      
      {/* Brand Header */}
      <div className="flex flex-col items-center justify-center mb-16">
        <div className="flex items-center mb-2">
          {/* Logo Icon */}
          <div className="w-14 h-14 bg-brand-500 rounded-2xl flex items-center justify-center shadow-glow mr-3">
             <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
               <path d="M14.8 9A2 2 0 0 1 17 11L17 13A2 2 0 0 1 15 15L9 15A2 2 0 0 1 7 13L7 11A2 2 0 0 1 9.2 9" />
               <path d="M9 10C9 10 10 8 12 8C14 8 15 10 15 10" />
             </svg>
          </div>
          {/* Logo Text */}
          <h1 className="text-5xl font-bold text-white tracking-tight">idfood</h1>
        </div>
        {/* Slogan */}
        <p className="text-sm font-bold text-slate-400 tracking-[0.3em] uppercase ml-1">The Future is Near</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => onSelect(role.id)}
            className="group relative bg-white rounded-2xl p-8 shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border-b-4 border-transparent hover:border-brand-500 overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full -mr-4 -mt-4 transition-colors duration-300 ${role.bgHover} opacity-20`}></div>

            <div className={`w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6 transition-all duration-300 ${role.bgHover} ${role.activeColor} ${role.textHover} shadow-sm group-hover:shadow-md`}>
              {role.icon}
            </div>
            
            <div className="text-left">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 group-hover:text-brand-500 transition-colors">{role.subtitle}</span>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-black">{role.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-600">
                {role.description}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
              <span className="text-sm font-semibold text-slate-900 group-hover:text-brand-600 transition-colors">Acessar Painel</span>
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-900 group-hover:bg-brand-500 group-hover:text-white transition-all">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};