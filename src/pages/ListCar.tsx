import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { carService } from '../services/carService';
import { useAuth } from '../context/AuthContext';
import { Car as CarIcon, Upload, Loader2, ArrowLeft, Info, DollarSign, Tag } from 'lucide-react';
import { toast } from 'sonner';

const ListCar: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    model: '',
    price_per_day: '',
    image_url: '',
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to list your car');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      await carService.createCar({
        owner_id: user.id,
        name: formData.name,
        model: formData.model,
        price_per_day: Number(formData.price_per_day),
        image_url: formData.image_url,
        description: formData.description,
        is_available: true,
      });
      toast.success('Car listed successfully! It is now available for rent.');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Error listing car');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg text-text-primary pb-20">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <button
          onClick={() => navigate(-1)}
          className="neumorphic-button flex items-center gap-2 mb-8"
        >
          <ArrowLeft className="w-5 h-5 text-accent-gold" />
          <span className="font-bold tracking-wider text-xs uppercase">Back</span>
        </button>

        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 neumorphic-card rounded-3xl mb-6 group hover:scale-105 transition-transform duration-300">
            <CarIcon className="w-10 h-10 text-accent-blue group-hover:text-accent-gold transition-colors" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-text-primary mb-3">LIST YOUR CAR</h1>
          <p className="text-text-secondary font-medium uppercase tracking-widest text-xs">Earn money by sharing your car with the community</p>
        </div>

        <div className="neumorphic-card p-10">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest flex items-center gap-2 ml-1">
                  <Tag className="w-4 h-4 text-accent-gold" /> Car Name
                </label>
                <input
                  required
                  type="text"
                  className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all"
                  placeholder="e.g. Tesla Model 3"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest flex items-center gap-2 ml-1">
                  <Info className="w-4 h-4 text-accent-gold" /> Model / Year
                </label>
                <input
                  required
                  type="text"
                  className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all"
                  placeholder="e.g. 2023 Performance"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest flex items-center gap-2 ml-1">
                  <DollarSign className="w-4 h-4 text-accent-gold" /> Price Per Day (₹)
                </label>
                <input
                  required
                  type="number"
                  className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all"
                  placeholder="e.g. 5000"
                  value={formData.price_per_day}
                  onChange={(e) => setFormData({ ...formData, price_per_day: e.target.value })}
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest flex items-center gap-2 ml-1">
                  <Upload className="w-4 h-4 text-accent-gold" /> Image URL
                </label>
                <input
                  required
                  type="url"
                  className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Description</label>
              <textarea
                required
                className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all h-40 resize-none"
                placeholder="Describe your car's features, condition, and any special instructions..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="pt-6">
              <button
                disabled={loading}
                type="submit"
                className="cta-button w-full py-5 flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>
                    <Upload className="w-5 h-5" />
                    <span>LIST MY CAR</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-center text-text-secondary text-[10px] font-medium uppercase tracking-widest px-10 leading-relaxed opacity-60">
              By listing your car, you agree to our Terms of Service and verify that the vehicle is insured and in good working condition.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ListCar;
