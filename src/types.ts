export interface Location {
  lat: number;
  lng: number;
}

export interface MenuItem {
  name: string;
  price: number;
  description?: string;
}

export interface Place {
  id: string;
  name: string;
  category: 'food' | 'nightlife' | 'hostel';
  description: string;
  rating: number;
  priceRange: string;
  address: string;
  phone: string;
  website?: string;
  imageUrl: string;
  location: Location;
  amenities: string[];
  dietaryOptions?: string[];
  menu?: MenuItem[];
}

export interface Review {
  id: string;
  placeId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Deal {
  id: string;
  placeId: string;
  title: string;
  description: string;
  code: string;
  category: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'user' | 'admin';
  favorites: string[];
}
