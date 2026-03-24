
export enum UserRole {
  FREELANCER = 'FREELANCER',
  COMPANY = 'COMPANY',
  CLIENT = 'CLIENT'
}

export interface User {
  id: string;
  name: string;
  handle: string;
  role: UserRole;
  avatar: string;
  skills: string[];
  niche: string; // Added for leaderboard filtering
  rating: number;
  completedJobs: number;
  badge?: 'Gold' | 'Silver' | 'Bronze' | 'Rising Star';
  hourlyRate?: number;
  bio: string;
  tools?: string[];
  connectedClients?: number;
}

export interface Gig {
  id: string;
  title: string;
  description: string;
  budget: number;
  budgetType: 'Fixed' | 'Hourly';
  postedBy: User;
  postedAt: string;
  tags: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Expert';
  proposalsCount: number;
}

export interface Solution {
  id: string;
  title: string;
  description: string;
  price: number;
  author: User;
  image: string;
  category: string;
  rating: number;
  sales: number;
}

// Learning Platform Types
export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
}

export interface CourseModule {
  id: string;
  title: string;
  tier: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  content: string; // Rich text or Markdown
  quiz: Question[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  modules: CourseModule[];
}

// Discussion / Ideation Types
export interface Comment {
  id: string;
  author: User;
  text: string;
  createdAt: string;
}

export interface DiscussionPost {
  id: string;
  title: string;
  description: string;
  author: User;
  bidCount: number; // The "BidCoin" votes
  status: 'Ideation' | 'Looking for Devs' | 'In Progress' | 'Launched';
  createdAt: string;
  tags: string[];
  comments: Comment[];
  discountPrice?: number; // The "Bid.it" discounted price if launched
}

export type ViewState = 'HOME' | 'GIGS' | 'POST' | 'SOLUTIONS' | 'LEADERBOARD' | 'LEARN' | 'PROFILE' | 'CART' | 'SELL' | 'AUTH' | 'DISCUSS';
