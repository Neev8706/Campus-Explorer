import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, onSnapshot, collection, addDoc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Place, Review } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { 
  Star, 
  MapPin, 
  Phone, 
  Globe, 
  Clock, 
  ChevronRight, 
  MessageSquare,
  Send,
  CheckCircle2,
  Navigation
} from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

const PlaceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user, profile } = useAuth();
  const [place, setPlace] = useState<Place | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    const unsubPlace = onSnapshot(doc(db, 'places', id), (docSnap) => {
      if (docSnap.exists()) {
        setPlace({ id: docSnap.id, ...docSnap.data() } as Place);
      }
      setLoading(false);
    });

    const q = query(collection(db, 'places', id, 'reviews'), orderBy('createdAt', 'desc'));
    const unsubReviews = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review));
      setReviews(docs);
    });

    return () => {
      unsubPlace();
      unsubReviews();
    };
  }, [id]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !id) {
      toast.error('Please sign in to leave a review');
      return;
    }
    if (!newReview.comment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'places', id, 'reviews'), {
        placeId: id,
        userId: user.uid,
        userName: profile?.displayName || 'Anonymous',
        rating: newReview.rating,
        comment: newReview.comment,
        createdAt: new Date().toISOString()
      });
      setNewReview({ rating: 5, comment: '' });
      toast.success('Review submitted!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  if (!place) return <div className="text-center py-20">Place not found</div>;

  return (
    <div className="pb-20">
      {/* Hero Header */}
      <div className="relative h-[400px]">
        <img 
          src={place.imageUrl} 
          alt={place.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-brand-primary text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg">
                {place.category}
              </span>
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-white font-bold">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                {place.rating}
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{place.name}</h1>
            <div className="flex flex-wrap items-center gap-6 text-white/80 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-primary" />
                {place.address}
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-brand-primary" />
                {place.priceRange}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-12">
        {/* Left Column: Info & Menu */}
        <div className="md:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">About</h2>
            <p className="text-slate-600 leading-relaxed text-lg">{place.description}</p>
          </section>

          {place.menu && place.menu.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Menu Highlights</h2>
                <button className="text-brand-primary font-bold text-sm flex items-center gap-1">
                  View Full Menu <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {place.menu.map((item, i) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{item.name}</h4>
                      <p className="text-slate-500 text-xs">{item.description}</p>
                    </div>
                    <span className="font-bold text-brand-primary">₹{item.price}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {place.amenities.map((amenity, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-600 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary" />
                  <span className="text-sm font-medium">{amenity}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Reviews Section */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <MessageSquare className="w-6 h-6 text-brand-primary" />
              <h2 className="text-2xl font-bold text-slate-900">Reviews ({reviews.length})</h2>
            </div>

            {user ? (
              <form onSubmit={handleSubmitReview} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-12">
                <h4 className="font-bold text-slate-900 mb-4">Write a Review</h4>
                <div className="flex gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                      className="focus:outline-none"
                    >
                      <Star className={cn(
                        "w-6 h-6 transition-colors",
                        star <= newReview.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"
                      )} />
                    </button>
                  ))}
                </div>
                <textarea
                  placeholder="Share your experience..."
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-primary min-h-[120px] mb-4 text-slate-900"
                  value={newReview.comment}
                  onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-brand-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-secondary transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="bg-slate-50 p-8 rounded-3xl text-center border-2 border-dashed border-slate-200 mb-12">
                <p className="text-slate-500 font-medium mb-4">Sign in to share your experience!</p>
                <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm">Sign In</button>
              </div>
            )}

            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <h5 className="font-bold text-slate-900">{review.userName}</h5>
                        <p className="text-xs text-slate-400">{format(new Date(review.createdAt), 'MMM d, yyyy')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-bold text-yellow-700">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{review.comment}</p>
                </div>
              ))}
              {reviews.length === 0 && (
                <p className="text-center text-slate-400 py-8">No reviews yet. Be the first to review!</p>
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Sidebar Info */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 sticky top-24">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Phone</p>
                  <p className="text-slate-900 font-bold">{place.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Hours</p>
                  <p className="text-slate-900 font-bold">11:00 AM - 11:30 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Address</p>
                  <p className="text-slate-900 font-bold">{place.address}</p>
                </div>
              </div>

              {place.website && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Website</p>
                    <a href={place.website} target="_blank" rel="noreferrer" className="text-brand-primary font-bold hover:underline">Visit Website</a>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-10 space-y-3">
              <button className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-brand-primary/20 hover:bg-brand-secondary transition-all flex items-center justify-center gap-2">
                <Navigation className="w-5 h-5" />
                Get Directions
              </button>
              <button className="w-full bg-white border border-slate-200 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                Call Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceDetail;
