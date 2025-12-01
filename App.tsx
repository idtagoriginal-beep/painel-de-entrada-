import React, { useState } from 'react';
import { UserRole, User } from './types';
import { RoleSelection } from './components/RoleSelection';
import { LoginForm } from './components/LoginForm';

const App: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // Simple mock logout
  const handleLogout = () => {
    setUser(null);
    setSelectedRole(null);
  };

  // Logged In View (Premium Dashboard Layout)
  if (user) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
        {/* Header Black with Orange Accent */}
        <header className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-lg">
          
          {/* Logo on Left */}
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center shadow-glow">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.8 9A2 2 0 0 1 17 11L17 13A2 2 0 0 1 15 15L9 15A2 2 0 0 1 7 13L7 11A2 2 0 0 1 9.2 9" />
                  <path d="M9 10C9 10 10 8 12 8C14 8 15 10 15 10" />
                </svg>
             </div>
             <div>
                <h1 className="text-xl font-bold text-white tracking-tight leading-none">idfood</h1>
                <p className="text-[0.6rem] font-bold text-slate-400 tracking-[0.2em] uppercase leading-none mt-0.5">The Future is Near</p>
             </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="hidden md:flex items-center space-x-3 text-right">
              <div>
                <h1 className="text-sm font-bold text-white leading-tight">{user.name}</h1>
                <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider block">
                  {user.role === UserRole.RESTAURANT && 'Proprietário'}
                  {user.role === UserRole.EMPLOYEE && 'Staff'}
                  {user.role === UserRole.CLIENT && 'Cliente'}
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-brand-500 font-bold text-lg">
                 {user.avatarUrl ? <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover rounded-xl"/> : user.name.charAt(0)}
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="text-sm font-semibold text-white bg-slate-800 hover:bg-red-600 hover:text-white px-5 py-2.5 rounded-lg transition-all duration-300 border border-slate-700"
            >
              Sair
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
          {/* Dashboard Content Card */}
          <div className="bg-white rounded-3xl shadow-premium border border-slate-200 overflow-hidden">
            <div className="h-2 bg-brand-500 w-full"></div>
            <div className="p-10 md:p-16 text-center">
              <div className="w-20 h-20 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Acesso Concedido</h2>
              <p className="text-slate-500 max-w-lg mx-auto text-lg mb-10">
                Você está autenticado no ambiente <strong>{user.role}</strong> do IDfood. 
                Sua sessão está segura e criptografada.
              </p>
              
              <div className="bg-slate-900 rounded-xl text-left max-w-2xl mx-auto overflow-hidden shadow-2xl">
                <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">User Payload</span>
                  <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                  </div>
                </div>
                <div className="p-6">
                  <pre className="text-sm font-mono text-brand-400 overflow-x-auto">
                    {JSON.stringify(user, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Authentication Flow (Dark Premium Theme)
  return (
    <div className="min-h-screen bg-dark-900 relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden">
      
      {/* Background Abstract Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-navy-800 rounded-full blur-[120px] opacity-40"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-900 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute top-[40%] left-[60%] w-[20%] h-[20%] bg-brand-600 rounded-full blur-[100px] opacity-10"></div>
      </div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute top-0 left-0 w-full h-full z-0 opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
      </div>

      <div className="relative z-10 w-full">
        {selectedRole ? (
          <LoginForm 
            role={selectedRole} 
            onBack={() => setSelectedRole(null)} 
            onSuccess={(u) => setUser(u)}
          />
        ) : (
          <RoleSelection onSelect={setSelectedRole} />
        )}
      </div>

      <div className="fixed bottom-6 w-full text-center text-slate-600 text-xs z-10 flex flex-col items-center">
        <p className="opacity-50 hover:opacity-100 transition-opacity">© 2024 IDfood System. The Future is Near.</p>
      </div>
    </div>
  );
};

export default App;