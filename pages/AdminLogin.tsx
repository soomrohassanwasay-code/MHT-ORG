
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid login credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-[90vh] flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 text-center">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#f16e22] transition-colors font-bold text-xs uppercase tracking-widest">
          <i className="fa-solid fa-arrow-left"></i>
          Back to Website
        </Link>
      </div>

      <div className="max-w-md w-full">
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
          {/* Login Banner */}
          <div className="bg-[#1a2e3b] px-10 py-10 text-center text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-[#f16e22] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                <i className="fas fa-user-shield text-xl"></i>
              </div>
              <h2 className="text-2xl font-black">Staff Login</h2>
              <p className="text-gray-400 font-bold text-[9px] uppercase tracking-[0.2em] mt-2">Administration Portal</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="p-8 md:p-10 space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold flex items-center gap-3 border border-red-100">
                <i className="fas fa-exclamation-circle"></i>
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-[#1a2e3b] uppercase tracking-wider">Official Email</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300">
                  <i className="fas fa-envelope text-xs"></i>
                </span>
                <input 
                  required 
                  type="email" 
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl pl-12 pr-5 py-3.5 focus:border-[#f16e22] outline-none transition-all font-medium text-sm"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-[#1a2e3b] uppercase tracking-wider">Secure Password</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300">
                  <i className="fas fa-lock text-xs"></i>
                </span>
                <input 
                  required 
                  type="password" 
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl pl-12 pr-5 py-3.5 focus:border-[#f16e22] outline-none transition-all font-medium text-sm"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="pt-2">
              <button 
                disabled={loading}
                type="submit" 
                className="w-full bg-[#f16e22] text-white py-4 rounded-xl font-black text-sm hover:bg-[#d65d1b] transition-all shadow-lg shadow-orange-100 disabled:opacity-50 uppercase tracking-widest flex items-center justify-center gap-3"
              >
                {loading ? (
                  <i className="fas fa-spinner animate-spin"></i>
                ) : (
                  <>
                    <span>Secure Access</span>
                    <i className="fas fa-sign-in-alt text-xs"></i>
                  </>
                )}
              </button>
            </div>

            <div className="text-center pt-6 border-t border-gray-50">
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-[0.2em] leading-relaxed">
                Authorized Personnel Only <br/>
                <span className="text-orange-300/40 font-medium">Internal monitoring active</span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
