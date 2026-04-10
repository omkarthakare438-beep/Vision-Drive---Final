import React from 'react';
import { Link } from 'react-router-dom';
import { Car as CarIcon, MapPin, ShieldCheck, Clock } from 'lucide-react';
import { Car } from '../services/carService';
import { formatCurrency } from '../lib/utils';

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  return (
    <div className="neumorphic-card overflow-hidden group">
      <div className="aspect-video relative overflow-hidden">
        <img
          src={car.image_url || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800'}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border ${
            car.is_available 
              ? 'bg-accent-gold/20 text-text-primary border-accent-gold/30' 
              : 'bg-red-500/10 text-red-600 border-red-500/20'
          }`}>
            {car.is_available ? 'Available' : 'Booked'}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-black text-text-primary tracking-tight">{car.name}</h3>
            <p className="text-text-secondary text-xs font-medium uppercase tracking-wider">{car.model}</p>
          </div>
          <div className="text-right">
            <p className="text-text-primary font-black text-xl">{formatCurrency(car.price_per_day)}</p>
            <p className="text-text-secondary text-[10px] uppercase font-bold">per day</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 my-6">
          <div className="flex items-center gap-2 text-text-secondary text-xs font-medium">
            <div className="w-6 h-6 rounded-lg neumorphic-inset flex items-center justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-blue" />
            </div>
            <span>Insured</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary text-xs font-medium">
            <div className="w-6 h-6 rounded-lg neumorphic-inset flex items-center justify-center">
              <Clock className="w-3.5 h-3.5 text-accent-gold" />
            </div>
            <span>24/7 Support</span>
          </div>
        </div>

        <Link
          to={`/car/${car.id}`}
          className="cta-button w-full"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
