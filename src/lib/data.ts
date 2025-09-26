import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(img => img.id === id);

export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  avatarHint: string;
  rating: number;
  helpfulness: number;
  bio: string;
  isVerified: boolean;
};

export type Post = {
  id: string;
  author: User;
  type: 'Need' | 'Offer' | 'Event';
  content: string;
  imageUrl?: string;
  imageHint?: string;
  createdAt: string;
  distance: string;
  comments: Comment[];
  isBoosted: boolean;
  location: { top: string; left: string; };
};

export type Comment = {
  id: string;
  author: User;
  content: string;
  createdAt: string;
};

const users: User[] = [
  {
    id: 'user-1',
    name: 'Anika Sharma',
    avatarUrl: getImage('user1')?.imageUrl || '',
    avatarHint: getImage('user1')?.imageHint || '',
    rating: 4.8,
    helpfulness: 92,
    bio: 'Frontend developer and DIY enthusiast. Always happy to lend a tool or a hand. Love baking and gardening on weekends.',
    isVerified: true,
  },
  {
    id: 'user-2',
    name: 'Rohan Mehta',
    avatarUrl: getImage('user2')?.imageUrl || '',
    avatarHint: getImage('user2')?.imageHint || '',
    rating: 4.5,
    helpfulness: 85,
    bio: 'Just moved to the neighborhood! Looking to connect with fellow sports lovers. Up for badminton, cricket, or a morning run.',
    isVerified: false,
  },
  {
    id: 'user-3',
    name: 'Priya Patel',
    avatarUrl: getImage('user3')?.imageUrl || '',
    avatarHint: getImage('user3')?.imageHint || '',
    rating: 4.9,
    helpfulness: 98,
    bio: 'Home chef specializing in authentic Indian cuisine. I often sell extra portions of my meals. Check out my offers!',
    isVerified: true,
  },
  {
    id: 'user-4',
    name: 'Vikram Singh',
    avatarUrl: getImage('user4')?.imageUrl || '',
    avatarHint: getImage('user4')?.imageHint || '',
    rating: 4.2,
    helpfulness: 70,
    bio: 'Student and part-time musician. Exploring the local music scene.',
    isVerified: false,
  },
   {
    id: 'user-5',
    name: 'Sameer Khan',
    avatarUrl: getImage('user5')?.imageUrl || '',
    avatarHint: getImage('user5')?.imageHint || '',
    rating: 4.6,
    helpfulness: 88,
    bio: 'Photographer and dog lover. You can find me at the park with my golden retriever, Leo.',
    isVerified: true,
  }
];

const comments: Comment[] = [
  {
    id: 'comment-1',
    author: users[1],
    content: 'I have one you can borrow! I\'m in apartment 4B.',
    createdAt: '2 hours ago',
  },
  {
    id: 'comment-2',
    author: users[0],
    content: 'Thanks Rohan! I\'ll message you directly.',
    createdAt: '1 hour ago',
  },
];

export const posts: Post[] = [
  {
    id: 'post-1',
    author: users[0],
    type: 'Need',
    content: 'Does anyone have a power drill I could borrow for an hour? I need to hang up some shelves.',
    imageUrl: getImage('post1')?.imageUrl,
    imageHint: getImage('post1')?.imageHint,
    createdAt: '3 hours ago',
    distance: '150 meters away',
    comments: comments,
    isBoosted: true,
    location: { top: '30%', left: '40%' },
  },
  {
    id: 'post-2',
    author: users[1],
    type: 'Event',
    content: 'Looking for a badminton partner for a quick game this evening at the community court. Anyone interested?',
    imageUrl: getImage('post2')?.imageUrl,
    imageHint: getImage('post2')?.imageHint,
    createdAt: '8 hours ago',
    distance: '600 meters away',
    comments: [],
    isBoosted: false,
    location: { top: '65%', left: '60%' },
  },
  {
    id: 'post-3',
    author: users[2],
    type: 'Offer',
    content: 'I\'ve made extra Paneer Butter Masala today. Selling portions for ₹150. DM me if you\'d like to buy some!',
    imageUrl: getImage('post3')?.imageUrl,
    imageHint: getImage('post3')?.imageHint,
    createdAt: '1 day ago',
    distance: '0.8 km away',
    comments: [],
    isBoosted: false,
    location: { top: '50%', left: '20%' },
  },
];

export const getMockUsers = () => users;
export const getMockUser = (id: string) => users.find(u => u.id === id);
export const getMockPosts = () => posts;
export const getLoggedInUser = () => users[0];
