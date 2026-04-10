import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Car, Mail, Lock, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) throw error;

      toast.success('Welcome back!');
      navigate('/');
    } catch (error: any) {
      toast.error(error.message || 'Error signing in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-primary-bg px-4">
      <div className="w-full max-w-md neumorphic-card p-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 neumorphic-card mb-6 group">
            <Car className="w-10 h-10 text-accent-gold group-hover:scale-110 transition-transform" />
          </div>
          <h1 className="text-4xl font-black text-text-primary tracking-tight">Welcome Back</h1>
          <p className="text-text-secondary mt-2 font-medium uppercase tracking-widest text-xs">Sign in to manage your bookings</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-blue" />
              <input
                required
                type="email"
                className="w-full neumorphic-inset py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 transition-all text-text-primary font-bold"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-gold" />
              <input
                required
                type="password"
                className="w-full neumorphic-inset py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-gold/30 transition-all text-text-primary font-bold"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="cta-button w-full !py-4 text-sm uppercase tracking-widest disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Login'}
          </button>
        </form>

        <p className="text-center text-text-secondary mt-10 text-sm font-medium">
          Don't have an account?{' '}
          <Link to="/signup" className="text-accent-blue font-black hover:underline uppercase tracking-widest text-xs">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
