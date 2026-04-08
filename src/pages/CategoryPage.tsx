import React, { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Place } from '../types';
import { Link } from 'react-router-dom';
import { Star, MapPin, Search, SlidersHorizontal, Utensils, Music, Bed } from 'lucide-react';
import { cn } from '../lib/utils';

interface CategoryPageProps {
  category: 'food' | 'nightlife' | 'hostel';
}

const CategoryPage: React.FC<CategoryPageProps> = ({ category }) => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'name'>('rating');

  useEffect(() => {
    const q = query(
      collection(db, 'places'), 
      where('category', '==', category),
      orderBy(sortBy, sortBy === 'rating' ? 'desc' : 'asc')
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Place));
      setPlaces(docs);
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [category, sortBy]);

  const filteredPlaces = places.filter(place => 
    place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categoryInfo = {
    food: { title: 'Best Food Spots', icon: Utensils, desc: 'Discover amazing restaurants, cafes, and eateries near campus.' },
    nightlife: { title: 'Nightlife Guide', icon: Music, desc: 'Find the best bars, clubs, and entertainment venues near campus.' },
    hostel: { title: 'Student Housing', icon: Bed, desc: 'Browse verified hostels and PG accommodations near campus.' },
  }[category];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
            <categoryInfo.icon className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-slate-900">{categoryInfo.title}</h1>
            <p className="text-slate-500">{categoryInfo.desc}</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by name or description..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-primary transition-all text-slate-900"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <SlidersHorizontal className="w-4 h-4" />
              Sort by:
            </div>
            <select 
              className="bg-slate-50 border-none rounded-2xl px-4 py-3 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-brand-primary cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="rating">Highest Rated</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-slate-100 aspect-[4/3] rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : filteredPlaces.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-8">
          {filteredPlaces.map((place) => (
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
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-brand-primary transition-colors">{place.name}</h3>
                <p className="text-slate-500 text-sm line-clamp-2 mb-4">{place.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="truncate max-w-[150px]">{place.address}</span>
                  </div>
                  <span className="text-slate-900 font-bold text-sm">{place.priceRange}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-[3rem] border border-slate-100 shadow-sm">
          <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Search className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">No spots found</h3>
          <p className="text-slate-500">Try adjusting your search or check back later.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
