import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Place } from '../types';
import { Link } from 'react-router-dom';
import { Star, MapPin, Utensils, Music, Bed, Navigation } from 'lucide-react';
import L from 'leaflet';

// Fix for Leaflet default icon issue
const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const Explore = () => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [filter, setFilter] = useState<'all' | 'food' | 'nightlife' | 'hostel'>('all');
  const center: [number, number] = [12.9716, 77.5946]; // Bangalore center

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'places'), (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Place));
      setPlaces(docs);
    });
    return () => unsubscribe();
  }, []);

  const filteredPlaces = filter === 'all' ? places : places.filter(p => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 h-[calc(100vh-64px)] flex flex-col">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Explore Campus Map</h1>
        <p className="text-slate-500">Interactive map of all places near campus</p>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[
          { id: 'all', label: 'All', icon: MapPin },
          { id: 'food', label: 'Food', icon: Utensils },
          { id: 'nightlife', label: 'Nightlife', icon: Music },
          { id: 'hostel', label: 'Hostels', icon: Bed },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id as any)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
              filter === cat.id 
                ? 'bg-slate-900 text-white shadow-lg' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <cat.icon className="w-4 h-4" />
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex-grow rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-200 relative">
        <MapContainer center={center} zoom={13} className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {filteredPlaces.map((place) => (
            <Marker key={place.id} position={[place.location.lat, place.location.lng]}>
              <Popup className="custom-popup">
                <div className="w-64 p-1">
                  <img 
                    src={place.imageUrl} 
                    alt={place.name} 
                    className="w-full h-32 object-cover rounded-xl mb-3"
                    referrerPolicy="no-referrer"
                  />
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{place.name}</h3>
                  <div className="flex items-center gap-1 text-yellow-500 mb-2">
                    <Star className="w-4 h-4 fill-yellow-500" />
                    <span className="text-sm font-bold text-slate-900">{place.rating}</span>
                    <span className="text-slate-400 text-xs ml-1">({place.category})</span>
                  </div>
                  <p className="text-slate-500 text-xs line-clamp-2 mb-4">{place.description}</p>
                  <Link 
                    to={`/place/${place.id}`}
                    className="block w-full text-center bg-brand-primary text-white py-2 rounded-lg text-sm font-bold hover:bg-brand-secondary transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default Explore;
