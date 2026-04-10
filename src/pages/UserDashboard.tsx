import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookingService, Booking } from '../services/bookingService';
import { carService, Car } from '../services/carService';
import { formatCurrency } from '../lib/utils';
import { format } from 'date-fns';
import { Calendar, Clock, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const UserDashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [myCars, setMyCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [bookingsData, carsData] = await Promise.all([
        bookingService.getUserBookings(user!.id),
        carService.getCarsByOwner(user!.id)
      ]);
      setBookings(bookingsData);
      setMyCars(carsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId: string, carId: string) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      await bookingService.cancelBooking(bookingId, carId);
      toast.success('Booking cancelled successfully');
      fetchData();
    } catch (error) {
      toast.error('Error cancelling booking');
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg text-text-primary">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-black mb-2 tracking-tight">My Dashboard</h1>
          <p className="text-text-secondary font-medium uppercase tracking-widest text-xs">Manage your bookings and rental history</p>
        </div>

        {/* Bookings Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-black mb-8 flex items-center gap-3 text-text-primary">
            <div className="w-10 h-10 neumorphic-card flex items-center justify-center">
              <Calendar className="w-5 h-5 text-accent-gold" />
            </div>
            My Bookings
          </h2>
          {bookings.length > 0 ? (
            <div className="grid grid-cols-1 gap-8">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="neumorphic-card overflow-hidden flex flex-col md:flex-row p-4 gap-6"
                >
                  <div className="w-full md:w-72 h-48 md:h-auto overflow-hidden rounded-2xl neumorphic-inset p-1">
                    <img
                      src={booking.car?.image_url || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=600'}
                      alt={booking.car?.name}
                      className="w-full h-full object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="flex-1 p-2 flex flex-col justify-between">
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-black text-text-primary tracking-tight">{booking.car?.name}</h3>
                        <p className="text-accent-blue font-bold uppercase tracking-widest text-xs">{booking.car?.model}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-2 ${
                          booking.status === 'confirmed' ? 'bg-accent-gold/20 text-text-primary border-accent-gold/30' :
                          booking.status === 'cancelled' ? 'bg-red-500/10 text-red-600 border-red-500/20' :
                          'bg-accent-blue/20 text-text-primary border-accent-blue/30'
                        }`}>
                          {booking.status === 'confirmed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                          {booking.status === 'cancelled' && <XCircle className="w-3.5 h-3.5" />}
                          {booking.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-8">
                      <div className="space-y-2">
                        <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest flex items-center gap-1.5">
                          <Calendar className="w-3 h-3 text-accent-gold" /> Pickup
                        </p>
                        <p className="font-bold text-sm text-text-primary">{format(new Date(booking.start_date), 'MMM dd, yyyy')}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest flex items-center gap-1.5">
                          <Calendar className="w-3 h-3 text-accent-blue" /> Return
                        </p>
                        <p className="font-bold text-sm text-text-primary">{format(new Date(booking.end_date), 'MMM dd, yyyy')}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-accent-gold" /> Booked On
                        </p>
                        <p className="font-bold text-sm text-text-primary">{format(new Date(booking.created_at), 'MMM dd, yyyy')}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest">Total Paid</p>
                        <p className="font-black text-lg text-accent-gold drop-shadow-[0_0_5px_rgba(255,216,155,0.3)]">{formatCurrency(booking.total_price)}</p>
                      </div>
                    </div>

                    {booking.status === 'confirmed' && (
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleCancel(booking.id, booking.car_id)}
                          className="text-red-500 text-[10px] font-black uppercase tracking-widest hover:text-red-600 transition-colors neumorphic-button !px-4 !py-2"
                        >
                          Cancel Booking
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="neumorphic-card p-16 text-center">
              <p className="text-text-secondary mb-8 font-medium">You haven't made any bookings yet.</p>
              <button
                onClick={() => navigate('/')}
                className="cta-button mx-auto"
              >
                Browse Cars
              </button>
            </div>
          )}
        </div>

        {/* My Cars Section */}
        <div>
          <h2 className="text-2xl font-black mb-8 flex items-center gap-3 text-text-primary">
            <div className="w-10 h-10 neumorphic-card flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-accent-blue" />
            </div>
            My Listed Cars
          </h2>
          {myCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {myCars.map((car) => (
                <div key={car.id} className="neumorphic-card overflow-hidden group">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={car.image_url}
                      alt={car.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border backdrop-blur-md ${
                        car.is_available 
                          ? 'bg-accent-gold/20 text-text-primary border-accent-gold/30' 
                          : 'bg-red-500/10 text-red-600 border-red-500/20'
                      }`}>
                        {car.is_available ? 'Available' : 'Booked'}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-black text-text-primary tracking-tight">{car.name}</h3>
                    <p className="text-text-secondary text-xs font-bold uppercase tracking-widest mb-6">{car.model}</p>
                    <div className="flex justify-between items-center">
                      <p className="text-text-primary font-black">{formatCurrency(car.price_per_day)} <span className="text-text-secondary text-[10px] font-bold uppercase tracking-widest">/ day</span></p>
                      <button 
                        onClick={() => navigate(`/car/${car.id}`)}
                        className="text-accent-blue hover:text-accent-blue/80 text-[10px] font-black uppercase tracking-widest"
                      >
                        View Public Page
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="neumorphic-card p-16 text-center">
              <p className="text-text-secondary mb-8 font-medium">You haven't listed any cars for rent yet.</p>
              <button
                onClick={() => navigate('/list-car')}
                className="cta-button mx-auto"
              >
                List Your Car
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
