
import React, { useState } from 'react';
import { useApp, CAPITAL_CITY_ID } from '../context/AppContext';
import { 
  Bell, Search, Menu as MenuIcon, User as UserIcon, 
  Store, MessageCircle, Map, Landmark, LogOut, X, 
  ChevronRight, CircleDollarSign, CheckSquare, Trash2, Star as StarIcon, Languages
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  setActiveView: (view: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView }) => {
  const { user, logout, notifications, convertPoints, markNotificationRead, removeNotification, clearNotifications, t } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;
  const isRTL = user?.language === 'ar';

  if (!user) return <>{children}</>;

  const handleNotifClick = (id: string) => {
    markNotificationRead(id);
  };

  const handleDismiss = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    removeNotification(id);
  };

  return (
    <div className={`min-h-screen pb-20 lg:pb-0 bg-[#0f0f0f] ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Top Black Bar */}
      <header className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-xl h-16 flex items-center justify-between px-6 z-50 border-b border-gray-800/50 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="bg-yellow-500/10 p-2 rounded-xl border border-yellow-500/20">
            <CircleDollarSign className="text-yellow-500" size={20} />
          </div>
          <div className="flex flex-col cursor-pointer active:scale-95 transition-transform group" onClick={convertPoints}>
            <span className="text-[9px] text-gray-600 font-black leading-none uppercase tracking-tighter group-hover:text-yellow-500 transition-colors">Yield Protocol</span>
            <span className="text-yellow-500 font-anime text-2xl leading-none drop-shadow-lg">{user.octacoins.toFixed(1)}</span>
          </div>
        </div>
        
        <h1 
          className="font-anime text-3xl text-yellow-500 absolute left-1/2 -translate-x-1/2 cursor-pointer drop-shadow-[0_0_10px_rgba(234,179,8,0.3)] select-none hover:scale-110 transition-transform"
          onClick={() => setActiveView('capital')}
        >
          {t('app_name')}
        </h1>
        
        <div className="flex items-center gap-6">
          <div className="relative">
            <Bell 
              className={`cursor-pointer transition-all active:scale-90 ${unreadCount > 0 ? 'text-yellow-500' : 'text-gray-500 hover:text-yellow-500'}`} 
              onClick={() => setShowNotifications(!showNotifications)} 
              size={24}
            />
            {unreadCount > 0 && (
              <span className={`absolute -top-1 -right-1 bg-red-600 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black animate-pulse shadow-lg text-white`}>
                {unreadCount}
              </span>
            )}
          </div>
          <MenuIcon className="cursor-pointer text-gray-500 hover:text-yellow-500 transition-all active:scale-90" onClick={() => setShowMenu(true)} size={24} />
        </div>
      </header>

      {/* Main Container */}
      <div className="pt-16 max-w-2xl mx-auto min-h-screen bg-[#0f0f0f] border-x border-gray-900 shadow-2xl relative">
        {/* Cover Photo Area */}
        <div className="h-52 w-full bg-cover bg-center relative group" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1578632292335-df3abbb0d586?q=80&w=1200&auto=format&fit=crop')` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-black/10 to-black/30" />
          <div className={`absolute bottom-6 ${isRTL ? 'right-6 left-6 flex-row-reverse' : 'left-6 right-6'} flex items-end justify-between`}>
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
              <div className="relative group/pfp">
                <img src={user.profilePicture} className="w-20 h-20 rounded-3xl border-4 border-yellow-500 shadow-2xl bg-black object-cover transition-transform group-hover/pfp:scale-105 duration-500" alt="profile" />
                <div className={`absolute -bottom-1 ${isRTL ? '-left-1' : '-right-1'} bg-green-500 w-5 h-5 rounded-full border-4 border-[#0f0f0f] shadow-lg`} title="Citizen Active" />
              </div>
              <div className="mb-1">
                <h2 className="font-black text-white text-2xl leading-none uppercase tracking-tight drop-shadow-lg">{user.accountName}</h2>
                <div className={`flex items-center gap-2 mt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                   <span className="text-[10px] bg-yellow-500 text-black font-black px-3 py-1 rounded-full uppercase leading-none shadow-lg">{user.rank}</span>
                   <span className="text-[10px] text-blue-400 font-black uppercase tracking-widest drop-shadow-md">{user.points} PTS</span>
                </div>
              </div>
            </div>
            {activeView !== 'profile' && (
              <button 
                onClick={() => setActiveView('profile')}
                className="p-3 bg-black/50 backdrop-blur-md rounded-2xl border border-white/10 hover:border-yellow-500/50 transition-all text-white/50 hover:text-yellow-500 active:scale-90"
              >
                <UserIcon size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="sticky top-16 z-40 grid grid-cols-6 bg-black/80 backdrop-blur-xl border-b border-gray-800/50 shadow-xl">
          {[
            { id: 'capital', label: t('valerian'), icon: Landmark },
            { id: 'cities', label: t('districts'), icon: Map },
            { id: 'messaging', label: t('network'), icon: MessageCircle },
            { id: 'events', label: t('missions'), icon: Bell },
            { id: 'store', label: t('market'), icon: Store },
            { id: 'profile', label: t('citizen'), icon: UserIcon },
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setActiveView(btn.id)}
              className={`flex flex-col items-center justify-center py-4 px-1 transition-all relative ${activeView === btn.id ? 'text-yellow-500' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <btn.icon size={22} className={activeView === btn.id ? 'scale-110 drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]' : ''} />
              <span className="text-[8px] mt-1.5 font-black uppercase tracking-[0.2em] hidden sm:block">{btn.label}</span>
              {activeView === btn.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.6)] rounded-t-full" />}
            </button>
          ))}
        </div>

        {/* Dynamic View Injection */}
        <div className="min-h-screen">
          {children}
        </div>
      </div>

      {/* Notifications Drawer */}
      {showNotifications && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowNotifications(false)} />
          <div className={`relative w-full max-w-sm bg-[#121212] h-full shadow-2xl border-l border-gray-800/50 flex flex-col animate-in ${isRTL ? 'slide-in-from-left' : 'slide-in-from-right'} duration-300`}>
            <div className={`p-6 border-b border-gray-800 flex items-center justify-between bg-black/80 backdrop-blur-md shrink-0 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Bell size={20} className="text-yellow-500 animate-pulse" />
                <h3 className="font-anime text-2xl text-yellow-500 tracking-wider">STATE FEEDS</h3>
              </div>
              <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <button 
                  onClick={clearNotifications}
                  className="p-2.5 text-gray-500 hover:text-red-500 transition-colors rounded-xl hover:bg-red-500/10"
                >
                  <Trash2 size={18} />
                </button>
                <button onClick={() => setShowNotifications(false)} className="p-2.5 text-gray-500 hover:bg-white/5 rounded-xl transition-all active:scale-90">
                  <X size={24} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-gray-800/50 no-scrollbar pb-10">
              {notifications.length === 0 ? (
                <div className="p-20 text-center text-gray-800 flex flex-col items-center gap-6">
                  <CheckSquare size={32} className="opacity-10" />
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] leading-relaxed">State Log is Empty.</p>
                </div>
              ) : (
                notifications.map(n => (
                  <div key={n.id} className={`p-6 border-l-4 ${isRTL ? 'text-right' : ''} ${n.read ? 'opacity-40 border-transparent' : 'bg-yellow-500/5 border-yellow-500'}`}>
                    <p className={`text-sm leading-relaxed ${n.read ? 'text-gray-500' : 'text-gray-100 font-bold uppercase'}`}>{n.text}</p>
                    <span className="text-[9px] text-gray-600 mt-2 block font-black uppercase tracking-widest">{new Date(n.timestamp).toLocaleTimeString()}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Side Menu Drawer */}
      {showMenu && (
        <div className={`fixed inset-0 z-[60] flex ${isRTL ? 'justify-end' : 'justify-start'}`}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowMenu(false)} />
          <div className={`relative w-80 bg-[#121212] h-full shadow-2xl border-x border-gray-800/50 flex flex-col animate-in ${isRTL ? 'slide-in-from-right' : 'slide-in-from-left'} duration-300`}>
            <div className="p-8 border-b border-gray-800/50 bg-black text-center">
              <h3 className="font-anime text-4xl text-yellow-500">{t('app_name')}</h3>
              <p className="text-[10px] text-gray-500 uppercase font-black mt-2 tracking-widest">Virtual State OS</p>
            </div>
            <div className="flex-1 p-6 space-y-2 overflow-y-auto no-scrollbar">
              <MenuItem icon={Landmark} label={t('virtual_museum')} onClick={() => { setActiveView('museum'); setShowMenu(false); }} t={t} isRTL={isRTL} />
              <MenuItem icon={Bell} label={t('mission_board')} onClick={() => { setActiveView('events'); setShowMenu(false); }} t={t} isRTL={isRTL} />
              <MenuItem icon={Languages} label={t('language_settings')} onClick={() => { setActiveView('profile'); setShowMenu(false); }} t={t} isRTL={isRTL} />
              <MenuItem icon={LogOut} label={t('abandon_state')} color="text-red-500" onClick={() => { if(window.confirm("Abandon the State of Octania?")) logout(); }} t={t} isRTL={isRTL} />
            </div>
          </div>
        </div>
      )}

      {/* Bottom Nav Mobile */}
      <nav className={`fixed bottom-0 left-0 right-0 h-20 bg-black/90 backdrop-blur-xl border-t border-gray-800/50 lg:hidden flex items-center justify-around z-50 px-4 shadow-2xl ${isRTL ? 'flex-row-reverse' : ''}`}>
        {[
          { id: 'capital', icon: Landmark, label: t('valerian') },
          { id: 'cities', icon: Map, label: t('districts') },
          { id: 'messaging', icon: MessageCircle, label: t('network') },
          { id: 'profile', icon: UserIcon, label: t('citizen') },
        ].map(btn => (
          <button 
            key={btn.id}
            onClick={() => setActiveView(btn.id)}
            className={`flex flex-col items-center gap-1.5 transition-all active:scale-90 ${activeView === btn.id ? 'text-yellow-500' : 'text-gray-600'}`}
          >
            <btn.icon size={24} className={activeView === btn.id ? 'scale-110 drop-shadow-[0_0_10px_rgba(234,179,8,0.4)]' : ''} />
            <span className="text-[8px] font-black uppercase tracking-widest">{btn.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

const MenuItem: React.FC<{ icon: any, label: string, color?: string, onClick: () => void, t: any, isRTL: boolean }> = ({ icon: Icon, label, color, onClick, isRTL }) => (
  <button onClick={onClick} className={`w-full flex items-center justify-between p-4 rounded-2xl hover:bg-yellow-500/5 transition-all group active:scale-[0.97] border border-transparent hover:border-yellow-500/10 ${isRTL ? 'flex-row-reverse' : ''}`}>
    <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
      <div className={`p-3 rounded-xl bg-gray-900 group-hover:bg-yellow-500/20 shadow-lg transition-colors ${color || 'text-gray-500 group-hover:text-yellow-500'}`}>
        <Icon size={20} />
      </div>
      <span className={`text-xs font-black uppercase tracking-[0.2em] transition-all ${isRTL ? 'text-right' : ''} ${color || 'text-gray-400 group-hover:text-white'}`}>{label}</span>
    </div>
    <ChevronRight size={14} className={`text-gray-800 group-hover:text-yellow-500 transition-colors ${isRTL ? 'rotate-180' : ''}`} />
  </button>
);
