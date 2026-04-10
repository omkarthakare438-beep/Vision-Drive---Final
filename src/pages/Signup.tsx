import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Car, Mail, Lock, User, Phone, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const Signup: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            name: formData.name,
          }
        }
      });

      if (error) throw error;

      if (data.user) {
        // Create profile
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            name: formData.name,
            phone: formData.phone,
            role: 'user'
          });

        if (profileError) throw profileError;

        toast.success('Account created successfully! Please check your email.');
        navigate('/login');
      }
    } catch (error: any) {
      toast.error(error.message || 'Error creating account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-primary-bg px-4 py-12">
      <div className="w-full max-w-md neumorphic-card p-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 neumorphic-card mb-6 group">
            <Car className="w-10 h-10 text-accent-gold group-hover:scale-110 transition-transform" />
          </div>
          <h1 className="text-4xl font-black text-text-primary tracking-tight">Create Account</h1>
          <p className="text-text-secondary mt-2 font-medium uppercase tracking-widest text-xs">Join Vision Drive and start your journey</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-blue" />
              <input
                required
                type="text"
                className="w-full neumorphic-inset py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 transition-all text-text-primary font-bold"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-gold" />
              <input
                required
                type="email"
                className="w-full neumorphic-inset py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-gold/30 transition-all text-text-primary font-bold"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-blue" />
              <input
                required
                type="tel"
                className="w-full neumorphic-inset py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 transition-all text-text-primary font-bold"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-text-secondary mt-10 text-sm font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-accent-blue font-black hover:underline uppercase tracking-widest text-xs">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
