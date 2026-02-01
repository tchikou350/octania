
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, Post, City, Notification, UserRank, Event, Language } from '../types';
import { RANKS, POST_COSTS, INITIAL_LOGIN_REWARD, INTERACTION_POINTS, CITY_CREATION_COST } from '../constants';
import { translations } from '../translations';

interface RegistrationData {
  accountName: string;
  username: string;
  email: string;
  password?: string;
  profilePicture: string;
}

interface AppContextType {
  user: User | null;
  registeredUsers: User[];
  posts: Post[];
  cities: City[];
  events: Event[];
  notifications: Notification[];
  setUser: (user: User | null) => void;
  updateProfilePicture: (url: string) => void;
  updateLanguage: (lang: Language) => void;
  t: (key: string) => string;
  signUp: (data: RegistrationData) => boolean;
  signIn: (email: string, password?: string) => boolean;
  logout: () => void;
  addPost: (content: string, type: 'text' | 'image' | 'video' | 'poll', mediaUrl?: string, cityId?: string, eventId?: string) => void;
  deletePost: (postId: string) => void;
  repostToCity: (postId: string, targetCityId: string) => void;
  interactWithPost: (postId: string, type: 'like' | 'comment' | 'share', text?: string) => void;
  createCity: (name: string, description: string) => boolean;
  joinCity: (cityId: string) => void;
  leaveCity: () => void;
  convertPoints: () => void;
  addNotification: (text: string, type: 'info' | 'success' | 'warning' | 'rank') => void;
  toggleRSVP: (eventId: string) => void;
  addMission: (title: string, description: string, reward: number, capacity: number) => boolean;
  completeMission: (eventId: string) => void;
  markNotificationRead: (id: string) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const CAPITAL_CITY_ID = 'valerian-capital';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Localized Text Helper
  const t = useCallback((key: string): string => {
    const lang = user?.language || 'en';
    return translations[lang][key] || translations['en'][key] || key;
  }, [user?.language]);

  // Initial Database Load
  useEffect(() => {
    // Load Registered Users (The "Database")
    const savedDB = localStorage.getItem('octania_citizens_db');
    if (savedDB) {
      try {
        setRegisteredUsers(JSON.parse(savedDB));
      } catch (e) {
        console.error("Database corruption detected");
      }
    }

    // Load Active Session
    const savedUser = localStorage.getItem('octania_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed && typeof parsed === 'object') setUser(parsed);
      } catch (e) {
        localStorage.removeItem('octania_user');
      }
    }
    
    // Global data loads
    const savedPosts = localStorage.getItem('octania_posts');
    if (savedPosts) try { setPosts(JSON.parse(savedPosts)); } catch (e) {}

    const savedCities = localStorage.getItem('octania_cities');
    if (savedCities) {
      try { setCities(JSON.parse(savedCities)); } catch (e) {}
    } else {
      setCities([
        { id: CAPITAL_CITY_ID, name: 'Valerian', ownerId: 'system', members: [], treasury: 10000, description: 'The Glorious Capital of the State of Octania. Entry point for all Citizens.' }
      ]);
    }

    const savedEvents = localStorage.getItem('octania_events');
    if (savedEvents) try { setEvents(JSON.parse(savedEvents)); } catch (e) {}
  }, []);

  // Sync Active User to Database and localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('octania_user', JSON.stringify(user));
      // Update this user's entry in the registered users "database"
      setRegisteredUsers(prev => {
        const index = prev.findIndex(u => u.email === user.email);
        if (index === -1) return [...prev, user];
        const updated = [...prev];
        updated[index] = { ...user };
        return updated;
      });
      checkRankUpgrade();
    } else {
      localStorage.removeItem('octania_user');
    }
  }, [user]);

  // Sync Database to localStorage
  useEffect(() => {
    localStorage.setItem('octania_citizens_db', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  // Sync other data
  useEffect(() => { localStorage.setItem('octania_posts', JSON.stringify(posts)); }, [posts]);
  useEffect(() => { localStorage.setItem('octania_cities', JSON.stringify(cities)); }, [cities]);
  useEffect(() => { localStorage.setItem('octania_events', JSON.stringify(events)); }, [events]);

  const addNotification = (text: string, type: 'info' | 'success' | 'warning' | 'rank') => {
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      type,
      timestamp: Date.now(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const checkRankUpgrade = useCallback(() => {
    if (!user) return;
    const currentRankIndex = RANKS.findIndex(r => r.name === user.rank);
    const nextRank = RANKS[currentRankIndex + 1];
    
    if (nextRank && user.octacoins >= nextRank.cost) {
      setUser(prev => {
        if (!prev || prev.rank === nextRank.name) return prev;
        return {
          ...prev,
          rank: nextRank.name as UserRank,
          octacoins: prev.octacoins - nextRank.cost
        };
      });
      addNotification(`Promoted to ${nextRank.name}!`, 'rank');
    }
  }, [user?.octacoins, user?.rank]);

  const updateProfilePicture = (url: string) => {
    setUser(prev => prev ? { ...prev, profilePicture: url } : null);
    addNotification('Citizen ID updated with new visual data.', 'success');
  };

  const updateLanguage = (lang: Language) => {
    setUser(prev => prev ? { ...prev, language: lang } : null);
    addNotification(lang === 'ar' ? 'تم تحديث اللغة' : lang === 'fr' ? 'Langue mise à jour' : 'Language updated', 'success');
  };

  const signUp = (data: RegistrationData) => {
    const exists = registeredUsers.some(u => u.email === data.email);
    if (exists) {
      addNotification('This email is already registered in the State records.', 'warning');
      return false;
    }

    const newUser: User = {
      id: 'u' + Math.random().toString(36).substr(2, 6),
      username: data.username,
      accountName: data.accountName,
      email: data.email,
      profilePicture: data.profilePicture,
      dob: '2000-01-01',
      octacoins: INITIAL_LOGIN_REWARD,
      points: 0,
      rank: 'Octanian Citizen',
      friends: [],
      rsvps: [],
      cityId: CAPITAL_CITY_ID,
      language: 'en'
    };

    setCities(prev => prev.map(c => c.id === CAPITAL_CITY_ID ? { ...c, members: [...new Set([...c.members, newUser.id])] } : c));
    setUser(newUser);
    // Sync will push it to registeredUsers automatically via useEffect
    addNotification('Account established in the central database.', 'success');
    return true;
  };

  const signIn = (email: string, password?: string) => {
    // In a real app, password check happens here. For this simulation, any matching email is a login.
    const existingUser = registeredUsers.find(u => u.email === email);
    if (existingUser) {
      setUser(existingUser);
      addNotification('Access authorized. Session restored.', 'success');
      return true;
    }
    addNotification('Citizen record not found. Please register.', 'warning');
    return false;
  };

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('octania_user');
  }, []);

  const addMission = (title: string, description: string, reward: number, capacity: number) => {
    if (!user) return false;
    const totalCost = reward * capacity;
    if (user.octacoins < totalCost) {
      addNotification(`Insufficient OC. Need ${totalCost} OC to fund this mission.`, 'warning');
      return false;
    }

    const newEvent: Event = {
      id: 'mission-' + Math.random().toString(36).substr(2, 6),
      title,
      description,
      type: 'district',
      reward,
      banner: 'https://picsum.photos/seed/mission/800/400',
      startTime: 'Active Now',
      maxParticipants: capacity,
      participants: 0,
      completedBy: [],
      creatorId: user.id,
      creatorName: user.accountName,
      maxEntriesPerUser: 1
    };

    setEvents(prev => [newEvent, ...prev]);
    setUser(prev => prev ? { ...prev, octacoins: prev.octacoins - totalCost } : null);
    addNotification(`District Mission Deployed! ${totalCost} OC deducted from treasury.`, 'success');
    return true;
  };

  const completeMission = (eventId: string) => {
    // Mission completion logic
  };

  const toggleRSVP = (eventId: string) => {
    if (!user) return;
    const isRSVPed = user.rsvps.includes(eventId);
    setUser(prev => {
      if (!prev) return null;
      const newRsvps = isRSVPed 
        ? prev.rsvps.filter(id => id !== eventId)
        : [...prev.rsvps, eventId];
      
      return { ...prev, rsvps: newRsvps };
    });
    
    if (!isRSVPed) addNotification("Signed up for missions.", 'success');
  };

  const addPost = (content: string, type: 'text' | 'image' | 'video' | 'poll', mediaUrl?: string, cityId?: string, eventId?: string) => {
    if (!user) return;
    
    let postCost = POST_COSTS[type];
    let rewardAmount = 0;
    let actualCityId = cityId;
    let actualEventId = eventId;

    if (eventId) {
      const event = events.find(e => e.id === eventId);
      if (event) {
        const userEntries = posts.filter(p => p.authorId === user.id && p.relatedEventId === eventId).length;
        if (userEntries >= event.maxEntriesPerUser) {
          addNotification(`Mission limit reached.`, 'warning');
          return;
        }

        if (event.participants >= event.maxParticipants) {
          addNotification("Mission budget depleted.", 'warning');
          return;
        }

        actualCityId = CAPITAL_CITY_ID;
        rewardAmount = event.reward;
        postCost = 0; 

        setEvents(prev => prev.map(e => e.id === eventId ? { 
          ...e, 
          participants: e.participants + 1,
          completedBy: [...new Set([...e.completedBy, user.id])]
        } : e));
      }
    }

    if (user.octacoins < postCost) {
      addNotification(`Need ${postCost} OC.`, 'warning');
      return;
    }

    const city = cities.find(c => c.id === actualCityId);
    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      authorId: user.id,
      authorName: user.accountName,
      authorAvatar: user.profilePicture,
      content,
      type,
      mediaUrl,
      timestamp: Date.now(),
      likes: 0,
      likedBy: [],
      likedEarnedBy: [],
      commentEarnedBy: [],
      comments: [],
      views: Math.floor(Math.random() * 50),
      octacoinsEarned: 0,
      cityId: actualCityId,
      cityName: city?.name,
      repostedBy: [],
      relatedEventId: actualEventId
    };

    setPosts(prev => [newPost, ...prev]);
    setUser(prev => prev ? { 
      ...prev, 
      octacoins: prev.octacoins - postCost + rewardAmount 
    } : null);
  };

  const deletePost = (postId: string) => {
    if (!user) return;
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  const repostToCity = (postId: string, targetCityId: string) => {
    if (!user) return;
    const originalPost = posts.find(p => p.id === postId);
    if (!originalPost) return;

    if (originalPost.repostedBy?.includes(user.id)) {
      addNotification("Already shared.", 'warning');
      return;
    }

    const cost = POST_COSTS.share;
    if (user.octacoins < cost) {
      addNotification(`Share costs ${cost} OC.`, 'warning');
      return;
    }

    const targetCity = cities.find(c => c.id === targetCityId);
    const newPost: Post = {
      id: 'rp-' + Math.random().toString(36).substr(2, 6),
      authorId: user.id,
      authorName: user.accountName,
      authorAvatar: user.profilePicture,
      content: originalPost.content,
      type: originalPost.type,
      mediaUrl: originalPost.mediaUrl,
      timestamp: Date.now(),
      likes: 0,
      likedBy: [],
      likedEarnedBy: [],
      commentEarnedBy: [],
      comments: [],
      views: 0,
      octacoinsEarned: 0,
      cityId: targetCityId,
      cityName: targetCity?.name || 'UNKNOWN',
      repostedBy: [],
      relatedEventId: originalPost.relatedEventId
    };

    setPosts(prev => {
      const updatedPrev = prev.map(p => p.id === postId ? { ...p, repostedBy: [...(p.repostedBy || []), user.id] } : p);
      return [newPost, ...updatedPrev];
    });
    
    setUser(prev => prev ? { 
      ...prev, 
      octacoins: prev.octacoins - cost,
      points: prev.points + INTERACTION_POINTS.share
    } : null);
  };

  const interactWithPost = (postId: string, type: 'like' | 'comment' | 'share', text?: string) => {
    if (!user) return;
    let earnedPoints = 0;
    
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        if (type === 'like') {
          const isLiked = p.likedBy.includes(user.id);
          const hasEarned = p.likedEarnedBy?.includes(user.id);
          const newLikedBy = isLiked ? p.likedBy.filter(id => id !== user.id) : [...p.likedBy, user.id];
          let newLikedEarnedBy = p.likedEarnedBy || [];
          if (!isLiked && !hasEarned) {
            earnedPoints = INTERACTION_POINTS.like;
            newLikedEarnedBy = [...newLikedEarnedBy, user.id];
          }
          return { ...p, likedBy: newLikedBy, likedEarnedBy: newLikedEarnedBy, likes: newLikedBy.length };
        } else if (type === 'comment' && text) {
          const hasEarnedComment = p.commentEarnedBy?.includes(user.id);
          let newCommentEarnedBy = p.commentEarnedBy || [];
          if (!hasEarnedComment) {
            earnedPoints = INTERACTION_POINTS.comment;
            newCommentEarnedBy = [...newCommentEarnedBy, user.id];
          }
          return {
            ...p,
            commentEarnedBy: newCommentEarnedBy,
            comments: [...p.comments, {
              id: Date.now().toString(),
              authorId: user.id,
              authorName: user.accountName,
              text,
              timestamp: Date.now()
            }]
          };
        }
      }
      return p;
    }));

    if (earnedPoints > 0) setUser(prev => prev ? { ...prev, points: prev.points + earnedPoints } : null);
  };

  const convertPoints = () => {
    if (!user || user.points <= 0) return;
    const converted = Math.floor((user.points * 12) / 100);
    if (converted === 0) return;
    setUser(prev => prev ? {
      ...prev,
      octacoins: prev.octacoins + converted,
      points: prev.points % (100 / 12)
    } : null);
    addNotification(`Yield harvested: ${converted} OC.`, 'success');
  };

  const createCity = (name: string, description: string) => {
    if (user && user.cityId && user.cityId !== CAPITAL_CITY_ID) return false;
    if (!user || user.octacoins < CITY_CREATION_COST) return false;
    const newCity: City = {
      id: 'city-' + Math.random().toString(36).substr(2, 6),
      name,
      ownerId: user.id,
      members: [user.id],
      treasury: 150,
      description
    };
    setCities(prev => [...prev, newCity]);
    setUser(prev => prev ? { ...prev, cityId: newCity.id, octacoins: prev.octacoins - CITY_CREATION_COST } : null);
    return true;
  };

  const joinCity = (cityId: string) => {
    if (!user) return;
    if (user.cityId && user.cityId !== CAPITAL_CITY_ID) return;
    setCities(prev => prev.map(c => c.id === cityId ? { ...c, members: [...new Set([...c.members, user.id])] } : c));
    setUser(prev => prev ? { ...prev, cityId } : null);
  };

  const leaveCity = () => {};

  return (
    <AppContext.Provider value={{
      user, registeredUsers, setUser, updateProfilePicture, updateLanguage, t, posts, cities, events, notifications, signUp, signIn, logout, 
      addPost, deletePost, repostToCity, interactWithPost, createCity, joinCity, leaveCity, convertPoints, 
      addNotification, toggleRSVP, addMission, completeMission, markNotificationRead, removeNotification, clearNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
