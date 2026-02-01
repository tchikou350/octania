
import { RankInfo } from './types';

export const RANKS: RankInfo[] = [
  { name: 'Octanian Citizen', cost: 0 },
  { name: 'Shadow Beginner', cost: 86 },
  { name: 'Academy Student', cost: 270 },
  { name: 'Chakra Trainee', cost: 487 },
  { name: 'Gate Guardian', cost: 760 },
  { name: 'First Wave Fighter', cost: 1000 },
  { name: 'Twilight Ninja', cost: 1300 },
  { name: 'Sky Pirate', cost: 1900 },
  { name: 'Captain Octania', cost: 2680 },
  { name: 'New Age Shinobi', cost: 3400 },
  { name: 'Clan Leader', cost: 4500 },
  { name: 'Island Legacy Bearer', cost: 5000 },
  { name: 'Legend of the Seven Dimensions', cost: 5700 },
  { name: 'Supreme Senpai', cost: 6500 },
  { name: 'Delegate Leader', cost: 7000 },
];

export const POST_COSTS = {
  text: 7,
  image: 10,
  video: 13,
  poll: 15,
  share: 7
};

export const INTERACTION_POINTS = {
  like: 10,
  comment: 10,
  share: 7
};

export const CITY_INTERACTION_POINTS = {
  post: 2,
  image: 5,
  video: 7,
  share_capital: 1
};

export const CITY_CREATION_COST = 30;
export const TEAM_CREATION_COST = 30;
export const INITIAL_LOGIN_REWARD = 50;
