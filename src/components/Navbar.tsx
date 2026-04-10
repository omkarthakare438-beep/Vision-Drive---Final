import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, User, LogOut, LayoutDashboard, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, profile, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <nav className="bg-primary-bg sticky top-0 z-50 border-b border-secondary-surface/50 backdrop-blur-md bg-opacity-80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 neumorphic-card flex items-center justify-center group-hover:scale-110 transition-transform">
              <Car className="h-6 w-6 text-accent-gold" />
            </div>
            <span className="text-xl font-black tracking-tighter text-text-primary">VISION<span className="text-accent-blue">DRIVE</span></span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-text-secondary hover:text-text-primary transition-colors font-semibold text-sm uppercase tracking-widest">Home</Link>
            {user ? (
              <>
                <Link to="/list-car" className="text-accent-gold hover:text-accent-gold/80 transition-colors font-black text-sm uppercase tracking-widest">List Your Car</Link>
                <Link to="/dashboard" className="text-text-secondary hover:text-text-primary transition-colors font-semibold text-sm uppercase tracking-widest">My Bookings</Link>
                {isAdmin && (
                  <Link to="/admin" className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1 font-semibold text-sm uppercase tracking-widest">
                    <Settings className="w-4 h-4" /> Admin
                  </Link>
                )}
                <div className="flex items-center space-x-4 pl-4 border-l border-secondary-surface">
                  <span className="text-text-secondary text-xs font-black uppercase tracking-wider">Hi, {profile?.name}</span>
                  <button
                    onClick={handleSignOut}
                    className="w-10 h-10 neumorphic-button hover:text-red-500"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-6">
                <Link to="/login" className="text-text-secondary hover:text-text-primary transition-colors font-semibold text-sm uppercase tracking-widest">Login</Link>
                <Link
                  to="/signup"
                  className="cta-button !py-2.5 !px-6 text-sm uppercase tracking-widest"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
