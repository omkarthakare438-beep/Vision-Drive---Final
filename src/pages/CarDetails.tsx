import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { carService, Car } from '../services/carService';
import { bookingService } from '../services/bookingService';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../lib/utils';
import { Calendar, ShieldCheck, Zap, Fuel, Users, ArrowLeft, Loader2 } from 'lucide-react';
import { differenceInDays, format } from 'date-fns';
import { toast } from 'sonner';

const CarDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    if (id) fetchCar(id);
  }, [id]);

  const fetchCar = async (carId: string) => {
    try {
      const data = await carService.getCarById(carId);
      setCar(data);
    } catch (error) {
      console.error('Error fetching car:', error);
      toast.error('Car not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    if (!startDate || !endDate || !car) return 0;
    const days = differenceInDays(new Date(endDate), new Date(startDate));
    return Math.max(days, 1) * car.price_per_day;
  };

  const handleBooking = async () => {
    if (!user) {
      toast.error('Please login to book a car');
      navigate('/login');
      return;
    }

    if (!startDate || !endDate) {
      toast.error('Please select dates');
      return;
    }

    const todayStr = format(new Date(), 'yyyy-MM-dd');
    if (startDate < todayStr) {
      toast.error('Start date cannot be in the past');
      return;
    }

    if (endDate < startDate) {
      toast.error('End date must be after start date');
      return;
    }

    setBookingLoading(true);
    try {
      await bookingService.createBooking({
        user_id: user.id,
        car_id: car!.id,
        start_date: startDate,
        end_date: endDate,
        total_price: calculateTotal(),
        status: 'confirmed'
      });
      toast.success('Booking confirmed successfully!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Error creating booking');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-primary-bg flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-accent-gold animate-spin" />
      </div>
    );
  }

  if (!car) return null;

  return (
    <div className="min-h-screen bg-primary-bg text-text-primary pb-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="neumorphic-button !px-4 !py-2 mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-widest">Back to Fleet</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Image & Info */}
          <div className="space-y-8">
            <div className="aspect-video rounded-[32px] overflow-hidden neumorphic-card p-2">
              <img
                src={car.image_url || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=1200'}
                alt={car.name}
                className="w-full h-full object-cover rounded-[24px]"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-8">
              <div>
                <h1 className="text-5xl font-black mb-2 tracking-tight text-text-primary">{car.name}</h1>
                <p className="text-accent-blue text-lg font-bold uppercase tracking-[0.2em]">{car.model}</p>
              </div>

              <div className="neumorphic-inset p-6">
                <p className="text-text-secondary leading-relaxed font-medium">
                  {car.description || "Experience luxury and performance with this premium vehicle. Perfect for business trips, weekend getaways, or special occasions. Our cars are meticulously maintained to ensure your safety and comfort."}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { icon: Zap, label: 'Power', value: '450 HP', color: 'text-accent-gold' },
                  { icon: Fuel, label: 'Fuel', value: 'Petrol', color: 'text-accent-blue' },
                  { icon: Users, label: 'Seats', value: '5 Adults', color: 'text-accent-gold' },
                  { icon: ShieldCheck, label: 'Safety', value: '5 Star', color: 'text-accent-blue' }
                ].map((item, idx) => (
                  <div key={idx} className="neumorphic-card p-4 text-center">
                    <item.icon className={`w-6 h-6 ${item.color} mx-auto mb-2`} />
                    <p className="text-[10px] text-text-secondary uppercase font-black tracking-widest">{item.label}</p>
                    <p className="font-black text-text-primary">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Card */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="neumorphic-card p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <p className="text-text-secondary text-[10px] font-black uppercase tracking-widest">Price per day</p>
                  <p className="text-4xl font-black text-text-primary">{formatCurrency(car.price_per_day)}</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                  car.is_available 
                    ? 'bg-accent-gold/20 text-text-primary border-accent-gold/30' 
                    : 'bg-red-500/10 text-red-600 border-red-500/20'
                }`}>
                  {car.is_available ? 'Available' : 'Currently Booked'}
                </span>
              </div>

              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-2">Start Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent-gold" />
                      <input
                        type="date"
                        className="w-full neumorphic-inset py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-gold/30 transition-all text-sm font-bold"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        min={format(new Date(), 'yyyy-MM-dd')}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-2">End Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent-blue" />
                      <input
                        type="date"
                        className="w-full neumorphic-inset py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 transition-all text-sm font-bold"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        min={startDate || format(new Date(), 'yyyy-MM-dd')}
                      />
                    </div>
                  </div>
                </div>

                {startDate && endDate && (
                  <div className="neumorphic-inset p-6 space-y-4">
                    <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                      <span className="text-text-secondary">Rental Duration</span>
                      <span className="text-text-primary">{Math.max(differenceInDays(new Date(endDate), new Date(startDate)), 1)} days</span>
                    </div>
                    <div className="flex justify-between text-xl font-black border-t border-secondary-surface pt-4">
                      <span className="text-text-primary">Total Amount</span>
                      <span className="text-accent-gold drop-shadow-[0_0_8px_rgba(255,216,155,0.4)]">{formatCurrency(calculateTotal())}</span>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleBooking}
                  disabled={!car.is_available || bookingLoading}
                  className="cta-button w-full !py-5 text-lg uppercase tracking-[0.2em] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {bookingLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : car.is_available ? 'Confirm Booking' : 'Not Available'}
                </button>

                <p className="text-center text-text-secondary text-[10px] font-bold uppercase tracking-widest">
                  Free cancellation up to 24 hours before pickup.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
