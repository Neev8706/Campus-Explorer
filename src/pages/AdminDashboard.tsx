import React, { useState, useEffect } from 'react';
import { collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Place } from '../types';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  Database, 
  LayoutDashboard,
  Utensils,
  Music,
  Bed,
  Star
} from 'lucide-react';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Place>>({
    name: '',
    category: 'food',
    description: '',
    rating: 4.5,
    priceRange: '₹₹',
    address: '',
    phone: '',
    imageUrl: '',
    location: { lat: 12.9716, lng: 77.5946 },
    amenities: [],
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'places'), (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Place));
      setPlaces(docs);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddPlace = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'places'), {
        ...formData,
        amenities: typeof formData.amenities === 'string' ? (formData.amenities as string).split(',').map(s => s.trim()) : formData.amenities
      });
      toast.success('Place added successfully!');
      setIsAdding(false);
      setFormData({
        name: '',
        category: 'food',
        description: '',
        rating: 4.5,
        priceRange: '₹₹',
        address: '',
        phone: '',
        imageUrl: '',
        location: { lat: 12.9716, lng: 77.5946 },
        amenities: [],
      });
    } catch (error) {
      console.error(error);
      toast.error('Failed to add place');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this place?')) return;
    try {
      await deleteDoc(doc(db, 'places', id));
      toast.success('Place deleted');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const seedData = async () => {
    const mockPlaces = [
      {
        name: "Brahmin's Coffee Bar",
        category: "food",
        description: "Authentic filter coffee and idlis since 1965. A legendary spot in Bangalore.",
        rating: 4.8,
        priceRange: "₹",
        address: "Gandhi Bazaar, Basavanagudi",
        phone: "+91 80 2661 8661",
        imageUrl: "https://images.unsplash.com/photo-1544413647-ad51989e3da1?auto=format&fit=crop&q=80",
        location: { lat: 12.9432, lng: 77.5689 },
        amenities: ["Filter Coffee", "Quick Bites", "Traditional"],
        menu: [
          { name: "Idli", price: 35, description: "Soft steamed rice cakes" },
          { name: "Vada", price: 40, description: "Crispy lentil donuts" },
          { name: "Filter Coffee", price: 30, description: "Authentic decoction" }
        ]
      },
      {
        name: "Toit Brewpub",
        category: "nightlife",
        description: "Popular microbrewery with craft beers and amazing wood-fired pizzas.",
        rating: 4.7,
        priceRange: "₹₹₹",
        address: "Indiranagar, 100 Feet Road",
        phone: "+91 90197 13388",
        imageUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80",
        location: { lat: 12.9791, lng: 77.6408 },
        amenities: ["Craft Beer", "Live Music", "Outdoor Seating"],
        menu: [
          { name: "Toit Weiss", price: 350, description: "Hefeweizen" },
          { name: "Pepperoni Pizza", price: 550, description: "Wood fired" }
        ]
      },
      {
        name: "Stanza Living - Jayanagar",
        category: "hostel",
        description: "Premium co-living space designed for students with modern amenities.",
        rating: 4.5,
        priceRange: "₹₹₹",
        address: "11th Main, Jayanagar 4th Block",
        phone: "+91 80 4567 8901",
        imageUrl: "https://images.unsplash.com/photo-1555854817-5b2260d12c5c?auto=format&fit=crop&q=80",
        location: { lat: 12.9250, lng: 77.5897 },
        amenities: ["WiFi", "Housekeeping", "Gym", "Events"]
      }
    ];

    try {
      for (const place of mockPlaces) {
        await addDoc(collection(db, 'places'), place);
      }
      toast.success('Mock data seeded successfully!');
    } catch (error) {
      toast.error('Failed to seed data');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center">
            <LayoutDashboard className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-500">Manage campus spots and content</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={seedData}
            className="flex items-center gap-2 bg-slate-100 text-slate-700 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all"
          >
            <Database className="w-5 h-5" />
            Seed Data
          </button>
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-brand-primary/20 hover:bg-brand-secondary transition-all"
          >
            <Plus className="w-5 h-5" />
            Add New Place
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Places', value: places.length, icon: LayoutDashboard, color: 'text-slate-600' },
          { label: 'Food', value: places.filter(p => p.category === 'food').length, icon: Utensils, color: 'text-orange-500' },
          { label: 'Nightlife', value: places.filter(p => p.category === 'nightlife').length, icon: Music, color: 'text-pink-500' },
          { label: 'Hostels', value: places.filter(p => p.category === 'hostel').length, icon: Bed, color: 'text-indigo-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
            </div>
            <p className="text-sm text-slate-400 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Places Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Place</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Category</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Rating</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Price</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {places.map((place) => (
                <tr key={place.id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <img src={place.imageUrl} className="w-12 h-12 rounded-xl object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <div className="font-bold text-slate-900">{place.name}</div>
                        <div className="text-xs text-slate-400">{place.address}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      place.category === 'food' ? 'bg-orange-100 text-orange-600' :
                      place.category === 'nightlife' ? 'bg-pink-100 text-pink-600' :
                      'bg-indigo-100 text-indigo-600'
                    }`}>
                      {place.category}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-1 font-bold text-slate-900">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      {place.rating}
                    </div>
                  </td>
                  <td className="px-8 py-5 font-bold text-slate-900">{place.priceRange}</td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-brand-primary transition-colors">
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleDelete(place.id)}
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-slate-900">Add New Place</h3>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>
            
            <form onSubmit={handleAddPlace} className="p-8 overflow-y-auto space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Name</label>
                  <input 
                    required
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Category</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value as any})}
                  >
                    <option value="food">Food</option>
                    <option value="nightlife">Nightlife</option>
                    <option value="hostel">Hostel</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Description</label>
                <textarea 
                  required
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary min-h-[100px]"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Image URL</label>
                  <input 
                    required
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary"
                    value={formData.imageUrl}
                    onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Address</label>
                  <input 
                    required
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Rating</label>
                  <input 
                    type="number" step="0.1" min="0" max="5"
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary"
                    value={formData.rating}
                    onChange={e => setFormData({...formData, rating: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Price Range</label>
                  <input 
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary"
                    value={formData.priceRange}
                    onChange={e => setFormData({...formData, priceRange: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone</label>
                  <input 
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Amenities (comma separated)</label>
                <input 
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-brand-primary"
                  placeholder="WiFi, AC, Parking..."
                  value={formData.amenities}
                  onChange={e => setFormData({...formData, amenities: e.target.value as any})}
                />
              </div>

              <div className="pt-6 flex gap-4">
                <button 
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="flex-1 px-6 py-4 rounded-2xl font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-6 py-4 rounded-2xl font-bold bg-brand-primary text-white shadow-lg shadow-brand-primary/20 hover:bg-brand-secondary transition-all"
                >
                  Create Place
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
