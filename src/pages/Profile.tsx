import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Review, Place } from '../types';
import { Star, MessageSquare, Heart, Settings, User as UserIcon, Mail } from 'lucide-react';
import { format } from 'date-fns';

const Profile = () => {
  const { user, profile } = useAuth();
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [activeTab, setActiveTab] = useState<'reviews' | 'favorites'>('reviews');

  useEffect(() => {
    if (!user) return;

    // Fetch user reviews
    // Note: This requires a composite index if we query across all subcollections, 
    // but for simplicity we'll just show how it would look.
    // In a real app, we'd use a collection group query.
  }, [user]);

  if (!user || !profile) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden mb-12">
        <div className="h-48 gradient-bg relative">
          <div className="absolute -bottom-16 left-12">
            <div className="w-32 h-32 rounded-[2.5rem] border-8 border-white overflow-hidden shadow-lg">
              <img 
                src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
        
        <div className="pt-20 pb-12 px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">{profile.displayName}</h1>
              <div className="flex items-center gap-4 text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{profile.email}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <UserIcon className="w-4 h-4" />
                  <span className="text-sm capitalize font-medium">{profile.role}</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-slate-100 text-slate-700 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all">
                <Settings className="w-5 h-5" />
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-12">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Reviews</span>
                <span className="font-bold text-slate-900">0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Favorites</span>
                <span className="font-bold text-slate-900">0</span>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="flex gap-8 border-b border-slate-100 mb-8">
            <button 
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 text-sm font-bold transition-all relative ${
                activeTab === 'reviews' ? 'text-brand-primary' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                My Reviews
              </div>
              {activeTab === 'reviews' && <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-primary rounded-full" />}
            </button>
            <button 
              onClick={() => setActiveTab('favorites')}
              className={`pb-4 text-sm font-bold transition-all relative ${
                activeTab === 'favorites' ? 'text-brand-primary' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Favorites
              </div>
              {activeTab === 'favorites' && <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-primary rounded-full" />}
            </button>
          </div>

          <div className="space-y-6">
            {activeTab === 'reviews' ? (
              <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-slate-900 mb-2">No reviews yet</h4>
                <p className="text-slate-500">Start exploring and share your experiences!</p>
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                <Heart className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-slate-900 mb-2">No favorites yet</h4>
                <p className="text-slate-500">Save your favorite spots to find them easily later.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
