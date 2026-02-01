
export type UserRank = 
  | 'Octanian Citizen'
  | 'Shadow Beginner'
  | 'Academy Student'
  | 'Chakra Trainee'
  | 'Gate Guardian'
  | 'First Wave Fighter'
  | 'Twilight Ninja'
  | 'Sky Pirate'
  | 'Captain Octania'
  | 'New Age Shinobi'
  | 'Clan Leader'
  | 'Island Legacy Bearer'
  | 'Legend of the Seven Dimensions'
  | 'Supreme Senpai'
  | 'Delegate Leader';

export type Language = 'en' | 'ar' | 'fr';

export interface RankInfo {
  name: UserRank;
  cost: number;
}

export interface User {
  id: string;
  username: string;
  accountName: string;
  email: string;
  profilePicture: string;
  dob: string;
  octacoins: number;
  points: number;
  rank: UserRank;
  cityId?: string;
  friends: string[];
  bio?: string;
  rsvps: string[]; // Track event IDs the user signed up for
  language: Language;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  type: 'text' | 'image' | 'video' | 'poll';
  mediaUrl?: string;
  timestamp: number;
  likes: number;
  likedBy: string[]; // Current likers
  likedEarnedBy: string[]; // Users who already got points for liking
  commentEarnedBy: string[]; // Users who already got points for commenting
  comments: Comment[];
  views: number;
  octacoinsEarned: number;
  cityId?: string;
  cityName?: string;
  repostedBy: string[]; // Track who shared this post (and earned points for it)
  relatedEventId?: string; // ID of the mission this post completes
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  timestamp: number;
}

export interface City {
  id: string;
  name: string;
  ownerId: string;
  members: string[];
  treasury: number;
  description: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly' | 'district';
  reward: number; // Rewards in Octacoins per entry
  banner: string;
  startTime: string;
  maxParticipants: number; // Total slots available in the bounty pot
  participants: number; // Total slots taken
  completedBy: string[]; // IDs of users who finished this
  creatorId: string; // 'system' or User ID
  creatorName?: string;
  maxEntriesPerUser: number; // Maximum posts a user can submit for rewards (default 3)
}

export interface Notification {
  id: string;
  text: string;
  type: 'info' | 'success' | 'warning' | 'rank';
  timestamp: number;
  read: boolean;
}
