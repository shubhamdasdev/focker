// Shared types for Focker app — used as contracts between story branches

export type ItemCondition = 'Good' | 'Fair' | 'Well-worn';

export type ItemCategory =
  | 'Tools'
  | 'Garden'
  | 'Kitchen'
  | 'Sports & Outdoors'
  | 'Event & Party'
  | 'Home Improvement'
  | 'Electronics';

export interface BorrowabilityFactor {
  name: 'durability' | 'infrequency' | 'replacementCost' | 'portability';
  label: string;
  rating: 'High' | 'Medium' | 'Low';
  explanation: string;
}

export interface ItemDraft {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  category: ItemCategory;
  condition: ItemCondition;
  photos: string[]; // Storage URLs
  borrowabilityScore: number; // 1-10
  borrowabilityFactors: BorrowabilityFactor[];
  available: boolean;
  published: boolean;
  geohash: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  photoURL: string;
  phoneNumber: string;
  neighborhoodGeohash: string;
  neighborhoodRadius: number; // miles, 0.25-2
  createdAt: Date;
}

export interface IdentifyItemResponse {
  name: string;
  description: string;
  category: ItemCategory;
  condition: ItemCondition;
  borrowabilityScore: number;
  borrowabilityFactors: BorrowabilityFactor[];
  confidence: 'high' | 'low';
}
