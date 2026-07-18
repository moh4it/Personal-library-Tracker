import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LogIn, Mail, Lock, Shield, Loader2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const { login: authenticate } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    setError(null);
    setLoading(true);
    
    try {
      const res = await login({ email, password });
      authenticate(res.data.user, res.data.token);
      
      // Role-based navigation
      const dashboardPath = res.data.user.role === 'ADMIN' ? '/admin-dashboard' : '/dashboard';
      navigate(dashboardPath);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillCredentials = (role) => {
    if (role === 'admin') {
      setEmail('admin@example.com');
      setPassword('admin');
    } else {
      setEmail('user@example.com');
      setPassword('user');
    }
    setError(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
      >
        <div className=" `bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-center text-white relative">
          <div className="absolute top-4 right-4 bg-white/10 text-white/90 text-xs px-2 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>Interactive Demo</span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">Welcome Back</h2>
          <p className="text-slate-300 text-sm mt-2">Sign in to your dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && (
            <div className="p-3.5 text-sm bg-red-50 border border-red-200 text-red-600 rounded-lg font-medium">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider block">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400"><Mail className="w-4 h-4" /></span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all"
                placeholder="e.g. admin@example.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider block">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400"><Lock className="w-4 h-4" /></span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-slate-950 hover:bg-slate-900 text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
          >
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> <span>Verifying...</span></> : <><LogIn className="w-4 h-4" /> <span>Log In</span></>}
          </button>

          <div className="pt-4 border-t border-gray-100">
            <p className="text-xs text-center text-gray-500 font-medium mb-3">Quick fill demo accounts:</p>
            <div className="grid grid-cols-2 gap-2.5">
              <button type="button" onClick={() => fillCredentials('admin')} className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center gap-1.5"><Shield className="w-3.5 h-3.5" /> Admin</button>
              <button type="button" onClick={() => fillCredentials('user')} className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center gap-1.5"><LogIn className="w-3.5 h-3.5" /> User</button>
            </div>
          </div>

          <p className="text-xs text-center text-gray-500 pt-1">
            Don't have an account? <button type="button" onClick={() => navigate('/register')} className="text-slate-950 font-semibold hover:underline">Register here</button>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginForm;