
import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import CarCard from './components/CarCard';
import CarDetails from './components/CarDetails';
import AIChatbot from './components/AIChatbot';
import { MOCK_CARS, MAKES, BODY_TYPES } from './constants';
import { Car, FilterState } from './types';
import { Search, SlidersHorizontal, ChevronRight, Zap, Trophy, Shield, Car as CarIcon } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    make: '',
    bodyType: '',
    minPrice: 0,
    maxPrice: 300000,
    minYear: 2018,
  });

  const filteredCars = useMemo(() => {
    return MOCK_CARS.filter(car => {
      const matchSearch = car.model.toLowerCase().includes(filters.search.toLowerCase()) || 
                          car.make.toLowerCase().includes(filters.search.toLowerCase());
      const matchMake = !filters.make || car.make === filters.make;
      const matchBody = !filters.bodyType || car.bodyType === filters.bodyType;
      const matchPrice = car.price >= filters.minPrice && car.price <= filters.maxPrice;
      return matchSearch && matchMake && matchBody && matchPrice;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-600/10 backdrop-blur-md border border-blue-500/20 px-3 py-1.5 rounded-full text-blue-400 text-sm font-bold mb-6">
              <Zap className="w-4 h-4" />
              <span>Next-Gen Car Buying Experience</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-heading">
              Decent Cars, <span className="text-blue-500 underline decoration-blue-500/30">powered by AI.</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-lg">
              Decent Cars combines elite luxury inventory with advanced artificial intelligence to match you with your dream vehicle.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2">
                Browse Inventory
                <ChevronRight className="w-5 h-5" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-2xl transition-all flex items-center justify-center gap-2">
                Sell Your Car
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {[
          { icon: <Trophy className="w-8 h-8 text-amber-500" />, title: "Premium Selection", desc: "Curated collection of high-end, high-performance luxury vehicles." },
          { icon: <Zap className="w-8 h-8 text-blue-500" />, title: "AI-Powered Match", desc: "Our neural network finds the vehicle that fits your lifestyle perfectly." },
          { icon: <Shield className="w-8 h-8 text-emerald-500" />, title: "Verified & Inspected", desc: "Every car passes a rigorous 200-point inspection and history check." }
        ].map((feat, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hover:translate-y-[-4px] transition-transform duration-300">
            <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">{feat.icon}</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{feat.title}</h3>
            <p className="text-slate-500">{feat.desc}</p>
          </div>
        ))}
      </div>

      {/* Main Inventory Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <aside className="lg:w-64 space-y-8">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-6 font-bold text-slate-900">
                <SlidersHorizontal className="w-5 h-5 text-blue-600" />
                Filters
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Model or brand..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      value={filters.search}
                      onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Make</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none"
                    value={filters.make}
                    onChange={(e) => setFilters(prev => ({ ...prev, make: e.target.value }))}
                  >
                    <option value="">All Makes</option>
                    {MAKES.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Body Type</label>
                  <div className="space-y-2">
                    {BODY_TYPES.map(type => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="bodyType"
                          className="w-4 h-4 text-blue-600 rounded-full border-slate-300 focus:ring-blue-500"
                          checked={filters.bodyType === type}
                          onChange={() => setFilters(prev => ({ ...prev, bodyType: type }))}
                        />
                        <span className="text-sm text-slate-600 group-hover:text-blue-600 transition-colors">{type}</span>
                      </label>
                    ))}
                    <button 
                      onClick={() => setFilters(prev => ({ ...prev, bodyType: '' }))}
                      className="text-xs text-blue-600 font-medium hover:underline pt-1"
                    >
                      Clear selection
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Price Range</label>
                  <input 
                    type="range" 
                    min="0" 
                    max="300000" 
                    step="5000"
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) }))}
                  />
                  <div className="flex justify-between mt-2 text-sm font-bold text-slate-700">
                    <span>$0</span>
                    <span>${filters.maxPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Listings Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                Available Inventory <span className="text-slate-400 font-normal ml-2">({filteredCars.length})</span>
              </h2>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                Sort by:
                <select className="bg-transparent border-none focus:ring-0 text-slate-900 font-bold cursor-pointer">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                </select>
              </div>
            </div>

            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCars.map(car => (
                  <CarCard 
                    key={car.id} 
                    car={car} 
                    onViewDetails={setSelectedCar}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 border-dashed p-12 text-center">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No cars found</h3>
                <p className="text-slate-500 mb-6">Try adjusting your filters or ask our AI Concierge for recommendations.</p>
                <button 
                  onClick={() => setFilters({ search: '', make: '', bodyType: '', minPrice: 0, maxPrice: 300000, minYear: 2018 })}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating AI Assistant */}
      <AIChatbot inventory={MOCK_CARS} />

      {/* Detail Modal */}
      {selectedCar && (
        <CarDetails 
          car={selectedCar} 
          onClose={() => setSelectedCar(null)} 
        />
      )}

      {/* Footer (Simplified) */}
      <footer className="mt-20 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="bg-blue-600 p-1 rounded-lg">
              <CarIcon className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-slate-900">
              DriveSelect<span className="text-blue-600">AI</span>
            </span>
          </div>
          <p className="text-slate-500 text-sm">© 2024 DriveSelect AI. All rights reserved. Precision in every mile.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
