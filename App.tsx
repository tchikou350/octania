
import React, { useState, useRef, useMemo } from 'react';
import { AppProvider, useApp, CAPITAL_CITY_ID } from './context/AppContext';
import { Layout } from './components/Layout';
import { PostCard } from './components/PostCard';
import { reviewPost } from './services/geminiService';
import { ShieldCheck, Plus, Image as ImageIcon, Video, Send, Trophy, History, MessageCircle, Calendar, Users, Star, CheckCircle2, X, Landmark, ShieldAlert, Coins, ChevronLeft, ChevronRight, ArrowRight, Wallet, Lock, Flame, Info, Store as StoreIcon, Camera, Languages, User as UserIcon, LogOut } from 'lucide-react';
import { POST_COSTS, RANKS, CITY_CREATION_COST } from './constants';
import { Language } from './types';

const AuthView: React.FC = () => {
  const { signUp, signIn, t } = useApp();
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Registration Form State
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleAction = () => {
    if (isRegistering) {
      if (!fullName || !username || !email || !password || !profilePicture) {
        alert("All fields are mandatory, including profile picture!");
        return;
      }
      if (!validateEmail(email)) {
        alert("Please enter a valid email address!");
        return;
      }
      const success = signUp({ accountName: fullName, username, email, password, profilePicture });
      if (success) {
        // AppContext automatically sets the user on success
      }
    } else {
      if (!email || !password) {
        alert("Please enter your credentials!");
        return;
      }
      const success = signIn(email, password);
      if (!success) {
        // Error notification handled by context
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[url('https://picsum.photos/seed/octania-gate/1920/1080')] bg-cover bg-center overflow-y-auto py-10">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />
      <div className="relative z-10 w-full max-w-xl bg-[#121212] border border-yellow-500/30 p-8 sm:p-12 rounded-[2.5rem] shadow-[0_0_80px_rgba(234,179,8,0.15)] animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-yellow-500 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(234,179,8,0.4)] rotate-3">
             <Landmark size={40} className="text-black" />
          </div>
          <h1 className="font-anime text-7xl text-yellow-500 mb-2 drop-shadow-lg tracking-wider">{t('app_name')}</h1>
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4">
            {isRegistering ? 'Establishing Permanent Residency' : 'Authorization Required'}
          </p>
          <div className="w-24 h-1 bg-yellow-500/20 mx-auto rounded-full" />
        </div>
        
        <div className="space-y-6">
          {isRegistering && (
            <>
              {/* Profile Picture Upload Section */}
              <div className="flex flex-col items-center gap-4 mb-4">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`w-32 h-32 rounded-[2rem] border-4 border-dashed transition-all cursor-pointer flex items-center justify-center overflow-hidden group ${profilePicture ? 'border-yellow-500' : 'border-gray-800 hover:border-yellow-500/50 bg-black/50'}`}
                >
                  {profilePicture ? (
                    <img src={profilePicture} className="w-full h-full object-cover" alt="preview" />
                  ) : (
                    <div className="flex flex-col items-center text-gray-700 group-hover:text-yellow-500/50">
                      <Camera size={32} className="mb-2" />
                      <span className="text-[8px] font-black uppercase tracking-widest">Identify</span>
                    </div>
                  )}
                </div>
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Citizen Portrait *</label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-gray-500 uppercase ml-1 tracking-widest">Full Name *</label>
                  <input 
                    type="text" 
                    className="w-full bg-black/50 border border-gray-800 p-4 rounded-2xl focus:border-yellow-500 outline-none text-gray-200 transition-all placeholder:text-gray-800 text-sm"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ken Kaneki"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-gray-500 uppercase ml-1 tracking-widest">Nickname *</label>
                  <input 
                    type="text" 
                    className="w-full bg-black/50 border border-gray-800 p-4 rounded-2xl focus:border-yellow-500 outline-none text-gray-200 transition-all placeholder:text-gray-800 text-sm"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="one_eyed_ghoul"
                  />
                </div>
              </div>
            </>
          )}

          <div className="space-y-2">
            <label className="block text-[10px] font-black text-gray-500 uppercase ml-1 tracking-widest">Quantum Email *</label>
            <input 
              type="email" 
              className="w-full bg-black/50 border border-gray-800 p-4 rounded-2xl focus:border-yellow-500 outline-none text-gray-200 transition-all placeholder:text-gray-800 text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@octania.state"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] font-black text-gray-500 uppercase ml-1 tracking-widest">Access Protocol *</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full bg-black/50 border border-gray-800 p-4 rounded-2xl focus:border-yellow-500 outline-none text-gray-200 text-sm" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button 
            onClick={handleAction}
            className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-anime text-4xl py-5 rounded-[2rem] transition-all active:scale-95 shadow-2xl group relative overflow-hidden mt-4"
          >
            <span className="relative z-10">{isRegistering ? t('initialize') : t('enter_state')}</span>
            <div className="text-[9px] font-black uppercase tracking-[0.3em] mt-1 group-hover:tracking-[0.4em] transition-all relative z-10">{t('welcome_capital')}</div>
          </button>
          
          <div className="flex items-center justify-center gap-4 py-2">
            <div className="h-[1px] flex-1 bg-gray-900" />
            <button 
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-[10px] text-gray-600 hover:text-yellow-500 transition-colors uppercase font-black tracking-widest"
            >
              {isRegistering ? 'ALREADY A CITIZEN? LOGIN' : 'NEW TO OCTANIA? REGISTER'}
            </button>
            <div className="h-[1px] flex-1 bg-gray-900" />
          </div>
        </div>
      </div>
    </div>
  );
};

const PostCreationArea: React.FC<{ cityId?: string, cityName?: string, eventId?: string, onCancel?: () => void }> = ({ cityId, cityName, eventId, onCancel }) => {
  const { addPost, addNotification, user, t } = useApp();
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<{ url: string, type: 'image' | 'video' } | null>(null);
  
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedMedia({ url, type });
    }
  };

  const clearMedia = () => {
    if (selectedMedia) {
      URL.revokeObjectURL(selectedMedia.url);
      setSelectedMedia(null);
    }
    if (imageInputRef.current) imageInputRef.current.value = '';
    if (videoInputRef.current) videoInputRef.current.value = '';
  };

  const handlePost = async () => {
    if (!content.trim() && !selectedMedia) return;
    const postType = selectedMedia ? selectedMedia.type : 'text';
    const cost = eventId ? 0 : POST_COSTS[postType];
    if (!eventId && user && user.octacoins < cost) {
      addNotification(`Insufficient OC. Required: ${cost}`, 'warning');
      return;
    }
    setIsSubmitting(true);
    const status = await reviewPost(content, postType);
    if (!status.startsWith("APPROVED")) {
      addNotification(`Rejected: ${status}`, 'warning');
      setIsSubmitting(false);
      return;
    }
    addPost(content, postType, selectedMedia?.url, cityId, eventId);
    setContent('');
    setSelectedMedia(null);
    setIsSubmitting(false);
    if (onCancel) onCancel();
  };

  return (
    <div className={`bg-[#1a1a1a] rounded-3xl border ${eventId ? 'border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.1)]' : 'border-gray-800'} p-5 shadow-2xl mx-2 sm:mx-0`}>
      <div className="flex justify-between items-center mb-3 px-1">
        <span className="text-[9px] font-black uppercase text-gray-600 tracking-widest flex items-center gap-2">
           {eventId ? <Flame size={12} className="text-yellow-500" /> : null}
           {eventId ? "Mission Entry: Valerian Capital" : `Posting to ${cityName ? `District #${cityName}` : "Global Profile"}`}
        </span>
        <div className="flex items-center gap-1.5 text-yellow-500">
           {eventId ? <Star size={12} /> : <Coins size={12} />}
           <span className="text-[9px] font-black">
             {eventId ? "+10 OC REWARD" : `-${POST_COSTS[selectedMedia ? selectedMedia.type : 'text']} OC`}
           </span>
        </div>
      </div>
      <textarea 
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={eventId ? "Participate in the mission by posting..." : (cityName ? `Broadcast to ${cityName}...` : "Broadcast to Octania profile...")}
        className="w-full bg-black/50 border border-gray-800 rounded-2xl p-4 text-sm focus:outline-none focus:border-yellow-500 min-h-[100px] resize-none text-white font-medium"
      />
      {selectedMedia && (
        <div className="mt-4 relative rounded-2xl overflow-hidden border border-gray-800 bg-black">
          {selectedMedia.type === 'image' ? (
            <img src={selectedMedia.url} className="max-h-80 w-full object-contain" alt="preview" />
          ) : (
            <video src={selectedMedia.url} className="max-h-80 w-full object-contain" controls />
          )}
          <button onClick={clearMedia} className="absolute top-3 right-3 bg-black/80 p-2 rounded-full text-white hover:bg-red-500 transition-all shadow-lg active:scale-90">
            <X size={20} />
          </button>
        </div>
      )}
      <div className="flex items-center justify-between mt-4">
        <div className="flex gap-2">
          <input type="file" accept="image/*" className="hidden" ref={imageInputRef} onChange={(e) => handleMediaChange(e, 'image')} />
          <input type="file" accept="video/*" className="hidden" ref={videoInputRef} onChange={(e) => handleMediaChange(e, 'video')} />
          <button type="button" onClick={() => imageInputRef.current?.click()} className="p-3 bg-gray-900 rounded-xl hover:bg-yellow-500/10 text-gray-500 hover:text-yellow-500 transition-all active:scale-90">
            <ImageIcon size={22} />
          </button>
          <button type="button" onClick={() => videoInputRef.current?.click()} className="p-3 bg-gray-900 rounded-xl hover:bg-yellow-500/10 text-gray-500 hover:text-yellow-500 transition-all active:scale-90">
            <Video size={22} />
          </button>
        </div>
        <div className="flex gap-2">
          {onCancel && (
            <button onClick={onCancel} className="px-6 py-3.5 text-xs font-black text-gray-500 uppercase tracking-widest hover:text-white">CANCEL</button>
          )}
          <button 
            onClick={handlePost}
            disabled={isSubmitting || (!content.trim() && !selectedMedia)}
            className="bg-yellow-500 text-black px-10 py-3.5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-yellow-400 transition-all disabled:opacity-20 shadow-xl active:scale-95"
          >
            {isSubmitting ? 'UPLINKING...' : 'TRANSMIT'} <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

const EventsView: React.FC = () => {
  const { events, user, cities, posts, addMission, t } = useApp();
  const [filter, setFilter] = useState<'all' | 'daily' | 'weekly' | 'monthly' | 'district'>('all');
  const [showCreator, setShowCreator] = useState(false);
  const [activeParticipationId, setActiveParticipationId] = useState<string | null>(null);

  const [mTitle, setMTitle] = useState('');
  const [mDesc, setMDesc] = useState('');
  const [mReward, setMReward] = useState(10);
  const [mCapacity, setMCapacity] = useState(3);

  const isDistrictAdmin = useMemo(() => {
    if (!user) return false;
    return cities.some(c => c.ownerId === user.id);
  }, [user, cities]);

  const filteredEvents = events.filter(e => filter === 'all' || e.type === filter);

  const handleFoundMission = () => {
    if (addMission(mTitle, mDesc, mReward, mCapacity)) {
      setShowCreator(false);
      setMTitle('');
      setMDesc('');
    }
  };

  return (
    <div className="space-y-6 pt-2 pb-20">
      <div className="flex items-center justify-between px-4 sm:px-0">
        <h2 className="font-anime text-4xl text-yellow-500 tracking-tighter uppercase">{t('mission_board')}</h2>
        {isDistrictAdmin && (
          <button 
            onClick={() => setShowCreator(!showCreator)}
            className="bg-yellow-500 text-black px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl hover:bg-yellow-400 transition-all active:scale-95"
          >
            <Plus size={16} /> FOUND MISSION
          </button>
        )}
      </div>

      {showCreator && (
        <div className="bg-[#1a1a1a] border border-yellow-500/50 p-6 rounded-3xl shadow-2xl space-y-4 mx-4 sm:mx-0 animate-in zoom-in-95 duration-200">
          <input type="text" placeholder="MISSION TITLE" className="w-full bg-black border border-gray-800 p-4 rounded-2xl text-white outline-none focus:border-yellow-500 placeholder:text-gray-800" value={mTitle} onChange={(e) => setMTitle(e.target.value)} />
          <textarea placeholder="MISSION OBJECTIVE..." className="w-full bg-black border border-gray-800 p-4 rounded-2xl text-white min-h-[100px] outline-none focus:border-yellow-500 placeholder:text-gray-800" value={mDesc} onChange={(e) => setMDesc(e.target.value)} />
          <div className="grid grid-cols-2 gap-4">
             <input type="number" value={mReward} onChange={(e) => setMReward(Number(e.target.value))} className="bg-black border border-gray-800 p-3 rounded-xl text-yellow-500 outline-none" />
             <input type="number" value={mCapacity} onChange={(e) => setMCapacity(Number(e.target.value))} className="bg-black border border-gray-800 p-3 rounded-xl text-white outline-none" />
          </div>
          <button onClick={handleFoundMission} className="w-full bg-yellow-500 text-black py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-yellow-400 active:scale-95 transition-all shadow-xl">AUTHORIZE MISSION</button>
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 px-4 sm:px-0">
        {(['all', 'daily', 'weekly', 'monthly', 'district'] as const).map(type => (
          <button key={type} onClick={() => setFilter(type)} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all whitespace-nowrap border ${filter === type ? 'bg-yellow-500 text-black border-yellow-500 shadow-lg' : 'bg-[#1a1a1a] text-gray-500 border-gray-800'}`}>
            {type}
          </button>
        ))}
      </div>

      <div className="space-y-4 px-4 sm:px-0">
        {filteredEvents.map(event => {
          const userEntryCount = posts.filter(p => p.authorId === user?.id && p.relatedEventId === event.id).length;
          const isAtMaxEntries = userEntryCount >= (event.maxEntriesPerUser || 1);
          const isParticipating = activeParticipationId === event.id;
          return (
            <div key={event.id} className="bg-[#1a1a1a] border border-gray-800 rounded-3xl overflow-hidden group">
              {isParticipating ? (
                <div className="p-4"><PostCreationArea eventId={event.id} onCancel={() => setActiveParticipationId(null)} /></div>
              ) : (
                <>
                  <div className="h-40 w-full relative">
                    <img src={event.banner} className="w-full h-full object-cover opacity-40" alt={event.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
                  </div>
                  <div className="p-5 pt-0 -mt-8 relative z-10 space-y-4 text-center sm:text-left">
                    <h3 className="text-xl font-black text-white uppercase tracking-tight">{event.title}</h3>
                    <p className="text-xs text-gray-500">{event.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-[10px] font-black text-yellow-500 uppercase tracking-widest">REWARD: {event.reward} OC</div>
                      <button disabled={isAtMaxEntries} onClick={() => setActiveParticipationId(event.id)} className={`px-8 py-3 rounded-2xl text-[10px] font-black transition-all uppercase tracking-[0.2em] ${isAtMaxEntries ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500 text-black hover:bg-yellow-400 active:scale-95'}`}>
                        {isAtMaxEntries ? 'COMPLETED' : 'SUBMIT ENTRY'}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MainFeed: React.FC = () => {
  const { posts, t } = useApp();
  return (
    <div className="space-y-4 pt-2">
      <PostCreationArea />
      <div className="space-y-4 pb-20">
         <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] ml-2">{t('state_stream')}</h4>
        {posts.map(p => <PostCard key={p.id} post={p} />)}
      </div>
    </div>
  );
};

const CityGroupView: React.FC<{ cityId: string, onBack: () => void }> = ({ cityId, onBack }) => {
  const { cities, posts, user, joinCity, t } = useApp();
  const city = cities.find(c => c.id === cityId);
  const cityPosts = useMemo(() => posts.filter(p => p.cityId === cityId), [posts, cityId]);
  const isCurrentlyDeployed = user?.cityId === cityId;
  const isCapital = cityId === CAPITAL_CITY_ID;

  if (!city) return null;

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-[#1a1a1a] rounded-b-[2rem] border-x border-b border-gray-800 overflow-hidden shadow-2xl mb-6 mx-2 sm:mx-0">
        <div className="h-40 bg-gradient-to-br from-yellow-500 to-yellow-800 relative">
          <button onClick={onBack} className="absolute top-4 left-4 bg-black/50 p-2 rounded-full text-white"><ChevronLeft size={24} /></button>
          <div className="absolute bottom-4 left-6">
            <h2 className="text-4xl font-anime text-white drop-shadow-lg uppercase tracking-tight">{city.name}</h2>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-xl font-black text-white">{city.members.length}</div>
                <div className="text-[9px] text-gray-500 uppercase font-black tracking-widest">Citizens</div>
              </div>
            </div>
            {isCapital ? (
              <span className="bg-white/5 text-white/40 px-6 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-white/10 select-none">{t('permanent_citizen')}</span>
            ) : isCurrentlyDeployed ? (
              <span className="bg-yellow-500/10 text-yellow-500 px-6 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-yellow-500/20">{t('active_allegiance')}</span>
            ) : (
              <button onClick={() => joinCity(city.id)} className="bg-yellow-500 text-black px-8 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-yellow-400">SWEAR ALLEGIANCE</button>
            )}
          </div>
          <p className="text-sm text-gray-400 font-medium italic border-t border-gray-800 pt-4">"{city.description}"</p>
        </div>
      </div>
      <div className="space-y-4 px-2 sm:px-0">
        {(isCurrentlyDeployed || isCapital) && <PostCreationArea cityId={city.id} cityName={city.name} />}
        <div className="space-y-4 pb-20">
          {cityPosts.map(p => <PostCard key={p.id} post={p} />)}
        </div>
      </div>
    </div>
  );
};

const CityView: React.FC = () => {
  const { cities, createCity, user, t } = useApp();
  const [isCreating, setIsCreating] = useState(false);
  const [cityName, setCityName] = useState('');
  const [cityDesc, setCityDesc] = useState('');
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);

  if (selectedCityId) return <CityGroupView cityId={selectedCityId} onBack={() => setSelectedCityId(null)} />;

  return (
    <div className="space-y-6 pt-2 pb-10 px-4 sm:px-0">
      <div className="flex items-center justify-between">
        <h2 className="font-anime text-4xl text-yellow-500 uppercase tracking-tighter">{t('districts')}</h2>
        {(!user?.cityId || user.cityId === CAPITAL_CITY_ID) && (
          <button onClick={() => setIsCreating(true)} className="bg-yellow-500 text-black p-3 rounded-2xl"><Plus size={24} /></button>
        )}
      </div>
      {isCreating && (
        <div className="bg-[#1a1a1a] border border-yellow-500/50 p-6 rounded-3xl space-y-4">
          <input type="text" placeholder="CITY NAME" className="w-full bg-black border border-gray-800 p-4 rounded-2xl text-white outline-none focus:border-yellow-500" value={cityName} onChange={(e) => setCityName(e.target.value)} />
          <textarea placeholder="MISSION STATEMENT..." className="w-full bg-black border border-gray-800 p-4 rounded-2xl text-white min-h-[100px] outline-none focus:border-yellow-500" value={cityDesc} onChange={(e) => setCityDesc(e.target.value)} />
          <div className="flex gap-3">
            <button onClick={() => createCity(cityName, cityDesc) && setIsCreating(false)} className="flex-1 bg-yellow-500 text-black py-4 rounded-2xl font-black uppercase text-xs">AUTHORIZE ({CITY_CREATION_COST} OC)</button>
            <button onClick={() => setIsCreating(false)} className="flex-1 bg-gray-800 py-4 rounded-2xl font-black text-xs uppercase">ABORT</button>
          </div>
        </div>
      )}
      <div className="space-y-4">
        {cities.map(city => (
          <div key={city.id} onClick={() => setSelectedCityId(city.id)} className={`bg-[#1a1a1a] border-2 ${user?.cityId === city.id ? 'border-yellow-500 shadow-2xl' : 'border-gray-800'} p-6 rounded-3xl cursor-pointer hover:bg-[#222]`}>
            <h4 className="text-xl font-black text-white uppercase tracking-tight">#{city.name}</h4>
            <p className="text-xs text-gray-500 mt-2">{city.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const StoreView: React.FC = () => {
  const { t } = useApp();
  return (
    <div className="space-y-6 pt-2 h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <div className="bg-yellow-500/10 p-8 rounded-[3rem] border-2 border-dashed border-yellow-500/20 flex flex-col items-center gap-6">
        <StoreIcon size={64} className="text-yellow-500" />
        <div>
          <h3 className="text-2xl font-anime text-yellow-500 uppercase mb-2">{t('market_locked')}</h3>
          <p className="text-xs text-gray-500 font-black uppercase tracking-widest leading-relaxed">
            {t('opens_soon')}
          </p>
        </div>
      </div>
    </div>
  );
};

const ProfileView: React.FC = () => {
  const { user, updateProfilePicture, updateLanguage, logout, t } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateProfilePicture(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-8 pt-6 pb-20 px-4 sm:px-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[#1a1a1a] border border-gray-800 rounded-[2.5rem] p-8 text-center relative overflow-hidden group shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
        <div className="relative inline-block mb-6">
          <img src={user.profilePicture} className="w-32 h-32 rounded-[2.5rem] border-4 border-yellow-500 shadow-2xl bg-black object-cover" alt="profile" />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="absolute -bottom-2 -right-2 bg-yellow-500 text-black p-3 rounded-2xl shadow-xl hover:scale-110 transition-transform active:scale-90"
          >
            <Camera size={20} />
          </button>
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
        </div>
        <h2 className="text-3xl font-black text-white uppercase tracking-tight mb-2">{user.accountName}</h2>
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="text-[10px] bg-yellow-500 text-black font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">{user.rank}</span>
        </div>
        <div className="grid grid-cols-2 gap-4 border-t border-gray-800 pt-8 mt-4">
          <div className="text-center">
            <div className="text-2xl font-anime text-yellow-500">{user.octacoins.toFixed(1)}</div>
            <div className="text-[9px] text-gray-500 font-black uppercase tracking-widest">{t('octacoins')}</div>
          </div>
          <div className="text-center border-l border-gray-800">
            <div className="text-2xl font-anime text-blue-400">{user.points}</div>
            <div className="text-[9px] text-gray-500 font-black uppercase tracking-widest">{t('interaction_pts')}</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] ml-2">{t('language_settings')}</h3>
        <div className="grid grid-cols-3 gap-3">
          {(['en', 'ar', 'fr'] as Language[]).map(lang => (
            <button 
              key={lang}
              onClick={() => updateLanguage(lang)}
              className={`p-4 rounded-2xl border transition-all font-black text-xs uppercase tracking-widest ${user.language === lang ? 'bg-yellow-500 text-black border-yellow-500 shadow-xl' : 'bg-[#1a1a1a] text-gray-500 border-gray-800 hover:border-gray-700'}`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={() => { if(window.confirm("Abandon the State of Octania?")) logout(); }}
        className="w-full bg-red-500/10 text-red-500 border border-red-500/20 py-5 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-red-500 hover:text-white transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
      >
        <LogOut size={18} /> {t('abandon_state')}
      </button>
    </div>
  );
};

const SimplePlaceholderView: React.FC<{ title: string, icon: any }> = ({ title, icon: Icon }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center px-6">
    <div className="bg-gray-900/50 p-10 rounded-[3rem] border-2 border-dashed border-gray-800 flex flex-col items-center gap-6">
      <Icon size={64} className="text-gray-700" />
      <div>
        <h3 className="text-2xl font-anime text-gray-600 uppercase mb-2">{title}</h3>
        <p className="text-[10px] text-gray-700 font-black uppercase tracking-[0.3em]">Sector Currently Encrypted</p>
      </div>
    </div>
  </div>
);

const AppContent: React.FC = () => {
  const { user } = useApp();
  const [activeView, setActiveView] = useState('capital');

  if (!user) return <AuthView />;

  return (
    <Layout activeView={activeView} setActiveView={setActiveView}>
      {activeView === 'capital' && <MainFeed />}
      {activeView === 'cities' && <CityView />}
      {activeView === 'events' && <EventsView />}
      {activeView === 'store' && <StoreView />}
      {activeView === 'profile' && <ProfileView />}
      {activeView === 'messaging' && <SimplePlaceholderView title="NETWORK ARCHIVE" icon={MessageCircle} />}
      {activeView === 'museum' && <SimplePlaceholderView title="VIRTUAL MUSEUM" icon={Landmark} />}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
