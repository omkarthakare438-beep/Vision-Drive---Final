import React, { useEffect, useState } from 'react';
import { carService, Car } from '../services/carService';
import { bookingService, Booking } from '../services/bookingService';
import { Plus, Trash2, Edit2, Check, X, Loader2, Car as CarIcon, Calendar, Users, DollarSign } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [cars, setCars] = useState<Car[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [newCar, setNewCar] = useState({
    name: '',
    model: '',
    price_per_day: 0,
    image_url: '',
    description: '',
    is_available: true
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [carsData, bookingsData] = await Promise.all([
        carService.getAllCars(),
        bookingService.getAllBookings()
      ]);
      setCars(carsData);
      setBookings(bookingsData);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCar = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await carService.createCar(newCar);
      toast.success('Car added successfully');
      setShowAddModal(false);
      fetchData();
    } catch (error) {
      toast.error('Error adding car');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCar = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this car?')) return;
    try {
      await carService.deleteCar(id);
      toast.success('Car deleted successfully');
      fetchData();
    } catch (error) {
      toast.error('Error deleting car');
    }
  };

  const toggleAvailability = async (car: Car) => {
    try {
      await carService.updateCar(car.id, { is_available: !car.is_available });
      toast.success('Status updated');
      fetchData();
    } catch (error) {
      toast.error('Error updating status');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-bg text-text-primary p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
          <div>
            <h1 className="text-5xl font-black tracking-tighter mb-2">ADMIN CONSOLE</h1>
            <p className="text-text-secondary font-medium uppercase tracking-widest text-xs">Manage fleet, bookings and system status</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="cta-button px-8 py-4 flex items-center gap-3"
          >
            <Plus className="w-5 h-5" />
            <span>ADD NEW CAR</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="neumorphic-card p-8 group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center gap-5 mb-6">
              <div className="p-4 neumorphic-inset rounded-2xl">
                <CarIcon className="w-7 h-7 text-accent-blue" />
              </div>
              <p className="text-text-secondary uppercase text-[10px] font-bold tracking-[0.2em]">Total Fleet</p>
            </div>
            <p className="text-5xl font-black tracking-tighter text-text-primary">{cars.length}</p>
          </div>
          <div className="neumorphic-card p-8 group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center gap-5 mb-6">
              <div className="p-4 neumorphic-inset rounded-2xl">
                <Calendar className="w-7 h-7 text-accent-gold" />
              </div>
              <p className="text-text-secondary uppercase text-[10px] font-bold tracking-[0.2em]">Total Bookings</p>
            </div>
            <p className="text-5xl font-black tracking-tighter text-text-primary">{bookings.length}</p>
          </div>
          <div className="neumorphic-card p-8 group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center gap-5 mb-6">
              <div className="p-4 neumorphic-inset rounded-2xl">
                <DollarSign className="w-7 h-7 text-accent-blue" />
              </div>
              <p className="text-text-secondary uppercase text-[10px] font-bold tracking-[0.2em]">Revenue</p>
            </div>
            <p className="text-5xl font-black tracking-tighter text-accent-gold">{formatCurrency(bookings.reduce((acc, b) => acc + b.total_price, 0))}</p>
          </div>
        </div>

        {/* Tabs / Sections */}
        <div className="space-y-16">
          {/* Fleet Management */}
          <section>
            <h2 className="text-2xl font-black tracking-tighter mb-8 flex items-center gap-3 uppercase">
              <CarIcon className="w-7 h-7 text-accent-blue" /> Fleet Management
            </h2>
            <div className="neumorphic-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-secondary-surface/30 border-b border-black/5">
                    <tr>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">Car</th>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">Model</th>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">Price/Day</th>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">Status</th>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {cars.map(car => (
                      <tr key={car.id} className="hover:bg-accent-blue/5 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="neumorphic-inset p-1 rounded-lg">
                              <img src={car.image_url} className="w-16 h-10 object-cover rounded-md" alt="" />
                            </div>
                            <span className="font-bold text-text-primary tracking-tight">{car.name}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-text-secondary font-medium">{car.model}</td>
                        <td className="px-8 py-6 text-accent-blue font-black">{formatCurrency(car.price_per_day)}</td>
                        <td className="px-8 py-6">
                          <button
                            onClick={() => toggleAvailability(car)}
                            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md transition-all ${
                              car.is_available 
                                ? 'bg-accent-gold/20 text-text-primary border border-accent-gold/30' 
                                : 'bg-red-500/20 text-red-600 border border-red-500/30'
                            }`}
                          >
                            {car.is_available ? 'Available' : 'Booked'}
                          </button>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex justify-end gap-3">
                            <button className="neumorphic-button p-2.5 group-hover:scale-110 transition-transform">
                              <Edit2 className="w-4 h-4 text-accent-blue" />
                            </button>
                            <button
                              onClick={() => handleDeleteCar(car.id)}
                              className="neumorphic-button p-2.5 group-hover:scale-110 transition-transform"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Recent Bookings */}
          <section>
            <h2 className="text-2xl font-black tracking-tighter mb-8 flex items-center gap-3 uppercase">
              <Calendar className="w-7 h-7 text-accent-gold" /> Recent Bookings
            </h2>
            <div className="neumorphic-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-secondary-surface/30 border-b border-black/5">
                    <tr>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">Customer</th>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">Car</th>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">Dates</th>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">Total</th>
                      <th className="px-8 py-5 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {bookings.map(booking => (
                      <tr key={booking.id} className="hover:bg-accent-gold/5 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="font-bold text-text-primary tracking-tight">{booking.profile?.name}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-text-secondary font-medium">{booking.car?.name}</td>
                        <td className="px-8 py-6 text-text-secondary font-bold text-xs tracking-wider">
                          {format(new Date(booking.start_date), 'MMM dd')} - {format(new Date(booking.end_date), 'MMM dd')}
                        </td>
                        <td className="px-8 py-6 text-accent-blue font-black">{formatCurrency(booking.total_price)}</td>
                        <td className="px-8 py-6">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md ${
                            booking.status === 'confirmed' 
                              ? 'bg-accent-gold/20 text-text-primary border border-accent-gold/30' 
                              : 'bg-red-500/20 text-red-600 border border-red-500/30'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md">
          <div className="neumorphic-card w-full max-w-2xl p-10 max-h-[90vh] overflow-y-auto relative">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-3xl font-black tracking-tighter uppercase">Add New Vehicle</h3>
              <button onClick={() => setShowAddModal(false)} className="neumorphic-button p-2">
                <X className="w-6 h-6 text-accent-gold" />
              </button>
            </div>

            <form onSubmit={handleAddCar} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1">Car Name</label>
                <input
                  required
                  type="text"
                  className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all"
                  placeholder="e.g. Tesla Model S"
                  value={newCar.name}
                  onChange={e => setNewCar({ ...newCar, name: e.target.value })}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1">Model/Year</label>
                <input
                  required
                  type="text"
                  className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all"
                  placeholder="e.g. 2024 Plaid"
                  value={newCar.model}
                  onChange={e => setNewCar({ ...newCar, model: e.target.value })}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1">Price Per Day (₹)</label>
                <input
                  required
                  type="number"
                  className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all"
                  value={newCar.price_per_day}
                  onChange={e => setNewCar({ ...newCar, price_per_day: Number(e.target.value) })}
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1">Image URL</label>
                <input
                  required
                  type="url"
                  className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all"
                  placeholder="https://..."
                  value={newCar.image_url}
                  onChange={e => setNewCar({ ...newCar, image_url: e.target.value })}
                />
              </div>
              <div className="md:col-span-2 space-y-3">
                <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1">Description</label>
                <textarea
                  className="neumorphic-inset w-full py-4 px-5 focus:ring-2 focus:ring-accent-blue/30 outline-none transition-all h-32 resize-none"
                  placeholder="Tell us about the car..."
                  value={newCar.description}
                  onChange={e => setNewCar({ ...newCar, description: e.target.value })}
                />
              </div>
              <div className="md:col-span-2 pt-6">
                <button
                  disabled={submitting}
                  type="submit"
                  className="cta-button w-full py-5 flex items-center justify-center gap-3"
                >
                  {submitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                    <>
                      <Check className="w-5 h-5" />
                      <span>SAVE VEHICLE</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
