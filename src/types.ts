/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  destination: string;
  tourType: string;
  travelers: number;
  travelDate: string;
  message: string;
  status: 'Pending' | 'Contacted' | 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: string;
}

export interface FleetItem {
  id: string;
  name: string;
  type: string;
  capacity: string;
  features: string[];
  imageUrl: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'family' | 'pilgrimage' | 'houseboat' | 'resort' | 'group' | 'buses';
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
