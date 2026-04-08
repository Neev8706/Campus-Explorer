import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, limit, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Place } from '../types';
import { 
  Utensils, 
  Music, 
  Bed, 
  ArrowRight, 
  Star, 
  Map as MapIcon,
  TrendingUp,
  Search
} from 'lucide-react';
import { motion } from 'motion/react';

const Home = () => {
  const [trendingPlaces, setTrendingPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'places'), orderBy('rating', 'desc'), limit(3));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const places = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Place));
      setTrendingPlaces(places);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const categories = [
    { name: 'Food', icon: Utensils, to: '/food', color: 'bg-orange-500', count: '40+' },
    { name: 'Nightlife', icon: Music, to: '/nightlife', color: 'bg-pink-500', count: '22+' },
    { name: 'Hostels', icon: Bed, to: '/hostels', color: 'bg-indigo-500', count: '16+' },
  ];

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-90" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-sm font-medium mb-6 border border-white/30">
              Campus Guide
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
              Explore Campus Life <br /> Like Never Before
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Your ultimate guide to food, nightlife, and accommodation. Discover, review, and save with exclusive student deals.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/explore" 
                className="w-full sm:w-auto bg-white text-brand-primary px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <MapIcon className="w-5 h-5" />
                Explore Map
              </Link>
              <Link 
                to="/food" 
                className="w-full sm:w-auto bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/30 transition-all"
              >
                View All Places
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Restaurants', value: '40+' },
            { label: 'Nightlife Venues', value: '22+' },
            { label: 'Hostels', value: '16+' },
            { label: 'Active Deals', value: '200+' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 text-center border border-slate-100">
              <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="flex items-center gap-2 text-brand-primary font-bold text-sm uppercase tracking-wider mb-2">
              <TrendingUp className="w-4 h-4" />
              Trending Now
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Popular spots among students</h2>
          </div>
          <Link to="/explore" className="hidden md:flex items-center gap-2 text-brand-primary font-semibold hover:gap-3 transition-all">
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="bg-slate-100 aspect-[4/3] rounded-3xl animate-pulse" />
            ))
          ) : trendingPlaces.length > 0 ? (
            trendingPlaces.map((place) => (
              <Link 
                key={place.id} 
                to={`/place/${place.id}`}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={place.imageUrl} 
                    alt={place.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-bold text-slate-900">{place.rating}</span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg">
                      {place.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-brand-primary transition-colors">{place.name}</h3>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4">{place.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <MapIcon className="w-3.5 h-3.5" />
                      <span className="truncate max-w-[150px]">{place.address}</span>
                    </div>
                    <span className="text-slate-900 font-bold text-sm">{place.priceRange}</span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-3 text-center py-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
              <p className="text-slate-500 font-medium">No spots found yet. Admin needs to add some!</p>
            </div>
          )}
        </div>
      </section>

      {/* Everything You Need */}
      <section className="bg-slate-900 py-24 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary/20 blur-[120px] rounded-full" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Everything You Need</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">From finding the perfect meal to discovering your new favorite hangout spot.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <Link 
                key={i} 
                to={cat.to}
                className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className={`${cat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                  <cat.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{cat.name}</h3>
                <p className="text-slate-400 mb-6">Explore the best {cat.name.toLowerCase()} spots near campus with real-time ratings.</p>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">{cat.count} Places</span>
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="gradient-bg rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-brand-primary/20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to Explore?</h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">Join thousands of students discovering the best of campus life.</p>
            <Link 
              to="/explore" 
              className="inline-flex items-center gap-2 bg-white text-brand-primary px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              Start Exploring <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
