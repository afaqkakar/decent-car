
import React from 'react';
import { Car as CarType } from '../types';
import { Gauge, Fuel, Settings2, ArrowUpRight } from 'lucide-react';

interface CarCardProps {
  car: CarType;
  onViewDetails: (car: CarType) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onViewDetails }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={car.image} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-xs font-bold text-slate-900 border border-white/20">
          {car.year}
        </div>
        <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">
          New Arrival
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">{car.make}</h3>
            <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{car.model}</h2>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-slate-900">${car.price.toLocaleString()}</p>
            <p className="text-xs text-slate-500">Est. $1,240/mo</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-100 mb-4">
          <div className="flex flex-col items-center gap-1">
            <Gauge className="w-4 h-4 text-slate-400" />
            <span className="text-[10px] text-slate-500 font-medium">{car.mileage.toLocaleString()} mi</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Fuel className="w-4 h-4 text-slate-400" />
            <span className="text-[10px] text-slate-500 font-medium">{car.fuelType}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Settings2 className="w-4 h-4 text-slate-400" />
            <span className="text-[10px] text-slate-500 font-medium">{car.transmission}</span>
          </div>
        </div>

        <button 
          onClick={() => onViewDetails(car)}
          className="w-full flex items-center justify-center gap-2 bg-slate-50 hover:bg-blue-600 hover:text-white text-slate-900 font-bold py-3 rounded-xl transition-all duration-300"
        >
          View Details
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CarCard;
