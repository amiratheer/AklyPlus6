
import React, { useState } from 'react';
import { Store, Mail, Lock } from 'lucide-react';

interface LoginProps {
  onLogin: (email: string, pass: string) => void;
  onToggleSignup: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onToggleSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-['Cairo']">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-xl overflow-hidden">
        <div className="bg-orange-600 p-10 text-white text-center">
          <div className="bg-white/20 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md shadow-inner">
            <Store size={40} />
          </div>
          <h2 className="text-3xl font-black">أكلي بلس</h2>
          <p className="opacity-80 text-sm mt-2 font-bold">بوابتك لإدارة الطلبات والتوصيل</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 mr-1 tracking-widest">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-12 pl-4 py-4.5 bg-slate-50 rounded-2xl border-none focus:ring-4 ring-orange-500/10 outline-none transition-all text-sm font-bold"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 mr-1 tracking-widest">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-12 pl-4 py-4.5 bg-slate-50 rounded-2xl border-none focus:ring-4 ring-orange-500/10 outline-none transition-all text-sm font-bold"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
          </div>

          <button type="submit" className="w-full bg-orange-600 text-white py-5 rounded-[2rem] font-black shadow-xl shadow-orange-100 hover:bg-orange-700 active:scale-95 transition-all text-lg">
            دخول للنظام
          </button>

          <div className="pt-8 border-t border-slate-50 text-center space-y-4">
             <div className="text-xs text-slate-400 font-bold">ليس لديك حساب؟ (للزبائن)</div>
             <button type="button" onClick={onToggleSignup} className="text-orange-600 font-black text-sm hover:underline underline-offset-4">إنشاء حساب جديد الآن</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
