
import React from 'react';
import { Car } from '../types';
import { X, ShieldCheck, MapPin, Calendar, Activity, Info } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface CarDetailsProps {
  car: Car;
  onClose: () => void;
}

const CarDetails: React.FC<CarDetailsProps> = ({ car, onClose }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-5xl h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        <div className="md:w-3/5 relative h-64 md:h-full">
          <img src={car.image} alt={car.model} className="w-full h-full object-cover" />
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 bg-white/90 backdrop-blur p-2 rounded-full text-slate-900 shadow-lg hover:bg-white md:hidden"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="md:w-2/5 flex flex-col h-full bg-white overflow-y-auto">
          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <button 
                  onClick={onClose}
                  className="hidden md:flex items-center gap-2 text-slate-400 hover:text-slate-600 mb-4 transition-colors"
                >
                  <X className="w-4 h-4" /> Close
                </button>
                <h1 className="text-3xl font-bold text-slate-900 mb-1">{car.year} {car.make} {car.model}</h1>
                <p className="text-slate-500 font-medium">Certified Pre-Owned • DriveSelect Verified</p>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="text-3xl font-bold text-blue-600">${car.price.toLocaleString()}</div>
              <div className="text-slate-400 line-through text-lg">${(car.price * 1.05).toLocaleString()}</div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-4">
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  <Activity className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Market Outlook</p>
                  <p className="text-sm text-slate-700 font-medium">Price is stable for this model</p>
                </div>
              </div>

              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={car.marketTrend}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="year" hide />
                    <YAxis hide domain={['dataMin - 5000', 'dataMax + 5000']} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'Value']}
                    />
                    <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border border-slate-100 rounded-2xl">
                  <div className="flex items-center gap-2 text-slate-500 mb-1">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase">Location</span>
                  </div>
                  <p className="text-sm font-semibold">San Francisco, CA</p>
                </div>
                <div className="p-4 border border-slate-100 rounded-2xl">
                  <div className="flex items-center gap-2 text-slate-500 mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase">Warranty</span>
                  </div>
                  <p className="text-sm font-semibold">12 Months Ltd.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  Key Features
                  <Info className="w-4 h-4 text-slate-400" />
                </h3>
                <div className="flex flex-wrap gap-2">
                  {car.features.map(f => (
                    <span key={f} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 mt-8">
                Confirm Availability
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
