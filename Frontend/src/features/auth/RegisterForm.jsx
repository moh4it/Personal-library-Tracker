import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserPlus, Mail, Lock, User as UserIcon, Shield, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { register } from '../../api/authApi';

const RegisterForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    username: '', 
    email: '', 
    password: '', 
    role: 'USER' 
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;
    }

    setError(null);
    setLoading(true);
    
    try {
     
      await register(formData);
      alert('Registration successful! Redirecting to login...');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
      >
        <div className=" `bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-center text-white">
          <h2 className="text-2xl font-semibold tracking-tight">Create Account</h2>
          <p className="text-slate-300 text-sm mt-2">Join the system and claim your access</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

        
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider block">Username</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400"><UserIcon className="w-4 h-4" /></span>
              <input
                type="text"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all"
                placeholder="e.g. read_enthusiast"
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
            </div>
          </div>

          
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider block">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400"><Mail className="w-4 h-4" /></span>
              <input
                type="email"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all"
                placeholder="e.g. read@example.com"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

        
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider block">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400"><Lock className="w-4 h-4" /></span>
              <input
                type="password"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all"
                placeholder="••••••••"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider block">Account Type</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({...formData, role: 'USER'})}
                className={`py-2.5 rounded-xl border text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                  formData.role === 'USER' ? 'border-slate-950 bg-slate-950 text-white' : 'border-gray-200 bg-gray-50'
                }`}
              >
                <UserIcon className="w-4 h-4" /> User
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, role: 'ADMIN'})}
                className={`py-2.5 rounded-xl border text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                  formData.role === 'ADMIN' ? 'border-slate-950 bg-slate-950 text-white' : 'border-gray-200 bg-gray-50'
                }`}
              >
                <Shield className="w-4 h-4" /> Admin
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 bg-slate-950 hover:bg-slate-900 text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
          >
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> <span>Registering...</span></> : <><UserPlus className="w-4 h-4" /> <span>Create Account</span></>}
          </button>

          <p className="text-xs text-center text-gray-500 pt-1">
            Already have an account?{' '}
            <button type="button" onClick={() => navigate('/login')} className="text-slate-950 font-semibold hover:underline">Log in here</button>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default RegisterForm;