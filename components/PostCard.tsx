
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Post } from '../types';
import { useApp, CAPITAL_CITY_ID } from '../context/AppContext';
/* Added Info to the imports */
import { Heart, MessageSquare, Share2, Eye, Coins, Send, MoreHorizontal, Trash2, Repeat, Star, MessageCircle, Landmark, MapPin, Flame, Info } from 'lucide-react';

export const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const { interactWithPost, deletePost, repostToCity, user, cities, events } = useApp();
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showRepostMenu, setShowRepostMenu] = useState(false);
  const [isAnimatingLike, setIsAnimatingLike] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isLiked = user ? post.likedBy.includes(user.id) : false;
  const isAuthor = user?.id === post.authorId;
  const hasReposted = user ? post.repostedBy?.includes(user.id) : false;

  const relatedEvent = useMemo(() => {
    if (!post.relatedEventId) return null;
    return events.find(e => e.id === post.relatedEventId);
  }, [post.relatedEventId, events]);

  // Determine user's current city name for the menu
  const userCity = useMemo(() => {
    if (!user?.cityId) return null;
    return cities.find(c => c.id === user.cityId);
  }, [user?.cityId, cities]);

  const handleLike = () => {
    if (!user) return;
    setIsAnimatingLike(true);
    interactWithPost(post.id, 'like');
    setTimeout(() => setIsAnimatingLike(false), 500);
  };

  const handleDelete = () => {
    if (window.confirm("ARE YOU SURE? This transmission will be permanently deleted from Octania records.")) {
      deletePost(post.id);
      setShowMenu(false);
    }
  };

  const handleRepostAction = (targetCityId: string) => {
    if (hasReposted) return;
    repostToCity(post.id, targetCityId);
    setShowRepostMenu(false);
    setShowMenu(false);
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    interactWithPost(post.id, 'comment', commentText);
    setCommentText('');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
        setShowRepostMenu(false);
      }
    };
    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenu]);

  return (
    <div className={`bg-[#1a1a1a] sm:border ${relatedEvent ? 'border-yellow-500/30 ring-1 ring-yellow-500/10' : 'border-gray-800'} sm:rounded-2xl overflow-hidden mb-3 shadow-xl transition-all hover:border-gray-700 animate-in fade-in slide-in-from-bottom-2 duration-300 mx-2 sm:mx-0`}>
      {/* Post Header */}
      <div className="p-3 sm:p-4 flex items-center justify-between relative">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={post.authorAvatar} className="w-10 h-10 rounded-full border border-gray-800 bg-black" alt="avatar" />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-[#1a1a1a] rounded-full" />
          </div>
          <div>
            <div className="font-bold text-sm sm:text-base flex items-center gap-2">
              <span className="hover:underline cursor-pointer">{post.authorName}</span>
              {relatedEvent ? (
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-yellow-500 text-black font-black uppercase tracking-widest flex items-center gap-1 shadow-lg">
                  <Flame size={10} /> MISSION ENTRY
                </span>
              ) : post.cityName ? (
                <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold uppercase tracking-tighter ${
                  post.cityId === CAPITAL_CITY_ID ? 'text-yellow-500 bg-yellow-900/30 border-yellow-500/20' : 'text-blue-400 bg-blue-900/30 border-blue-500/20'
                }`}>
                  #{post.cityName}
                </span>
              ) : (
                <span className="text-[9px] text-gray-500 px-2 py-0.5 rounded-full border border-gray-800 font-bold uppercase">Profile</span>
              )}
            </div>
            <div className="text-[10px] text-gray-500 flex items-center gap-1">
              {new Date(post.timestamp).toLocaleDateString()}
              <span>•</span>
              <Eye size={10} /> {post.views}
            </div>
          </div>
        </div>
        
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="text-gray-600 hover:text-gray-400 p-2 rounded-full hover:bg-white/5 transition-colors active:scale-90"
          >
            <MoreHorizontal size={20} />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-[#222] border border-gray-800 rounded-xl shadow-2xl z-20 py-1 overflow-hidden animate-in zoom-in-95 duration-100">
              <button 
                disabled={hasReposted}
                onClick={() => setShowRepostMenu(!showRepostMenu)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors font-bold uppercase tracking-widest text-[10px] ${hasReposted ? 'text-gray-600 cursor-not-allowed opacity-50' : 'text-yellow-500 hover:bg-yellow-500/10'}`}
              >
                <Repeat size={16} />
                <span>{hasReposted ? 'Transmission Reposted' : 'Repost Action (7 OC)'}</span>
              </button>
              
              {showRepostMenu && !hasReposted && (
                <div className="bg-[#111] border-y border-gray-800 py-1 flex flex-col">
                   <button 
                    onClick={() => handleRepostAction(CAPITAL_CITY_ID)}
                    className="w-full px-4 py-3 text-left text-[9px] font-black uppercase tracking-widest text-gray-300 hover:bg-yellow-500 hover:text-black transition-all flex items-center gap-2 border-b border-gray-800/50"
                   >
                      <Landmark size={12} /> Share to Valerian Capital
                   </button>
                   {userCity && userCity.id !== CAPITAL_CITY_ID && (
                     <button 
                      onClick={() => handleRepostAction(userCity.id)}
                      className="w-full px-4 py-3 text-left text-[9px] font-black uppercase tracking-widest text-gray-300 hover:bg-yellow-500 hover:text-black transition-all flex items-center gap-2"
                     >
                        <MapPin size={12} /> Share to #{userCity.name}
                     </button>
                   )}
                </div>
              )}

              {isAuthor && (
                <button 
                  onClick={handleDelete}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-500/10 transition-colors font-bold uppercase tracking-widest text-[10px] border-t border-gray-800"
                >
                  <Trash2 size={16} />
                  <span>Purge Transmission</span>
                </button>
              )}
              
              <button 
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-400 hover:bg-white/5 transition-colors font-bold uppercase tracking-widest text-[10px] border-t border-gray-800"
                onClick={() => {
                  navigator.clipboard.writeText(post.content);
                  setShowMenu(false);
                }}
              >
                <Share2 size={16} />
                <span>Copy Transmission Data</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Post Content */}
      <div className="px-3 sm:px-4 pb-3">
        {relatedEvent && (
          <div className="mb-2 p-2 bg-yellow-500/5 border border-yellow-500/10 rounded-xl flex items-start gap-2">
            <Info size={12} className="text-yellow-500 shrink-0 mt-0.5" />
            <span className="text-[10px] font-bold text-yellow-500/80 uppercase tracking-tighter leading-tight">Submitted for: {relatedEvent.title}</span>
          </div>
        )}
        <p className="text-gray-200 text-sm leading-relaxed whitespace-pre-wrap selection:bg-yellow-500 selection:text-black">{post.content}</p>
      </div>

      {/* Media Rendering */}
      {post.mediaUrl && (
        <div className="bg-black relative border-y border-gray-800 min-h-[200px] flex items-center justify-center overflow-hidden group">
          {post.type === 'image' && <img src={post.mediaUrl} className="w-full object-contain max-h-[600px] group-hover:scale-[1.01] transition-transform duration-700" alt="attachment" loading="lazy" />}
          {post.type === 'video' && <video src={post.mediaUrl} controls className="w-full max-h-[600px]" />}
          
          <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-yellow-500 border border-yellow-500/20 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            OCTANIA DATA: {post.type}
          </div>
        </div>
      )}

      {/* Interaction Stats */}
      <div className="px-4 py-2 flex items-center justify-between text-[11px] text-gray-500 border-b border-gray-900/50">
        <div className="flex items-center gap-1">
          <div className="flex -space-x-1">
            <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center text-white ring-2 ring-[#1a1a1a]">
              <Heart size={8} fill="white" />
            </div>
            {post.likes > 2 && (
              <div className="w-4 h-4 rounded-full bg-yellow-500 flex items-center justify-center text-black ring-2 ring-[#1a1a1a]">
                 <Star size={8} fill="black" />
              </div>
            )}
          </div>
          <span className="ml-1 font-medium">{isLiked ? (post.likes === 1 ? 'You like this' : `You and ${post.likes - 1} others`) : `${post.likes} Hearts`}</span>
        </div>
        <div className="flex gap-3 font-medium">
          <button onClick={() => setShowComments(!showComments)} className="hover:text-yellow-500">{post.comments.length} Reactions</button>
          <span>{(post.repostedBy?.length || 0)} Citizen Shares</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center px-1 py-1">
        <button 
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all active:scale-90 ${
            isLiked ? 'text-red-500 bg-red-500/5' : 'text-gray-400 hover:bg-white/5'
          }`}
        >
          <Heart size={20} className={`${isLiked ? 'fill-red-500' : ''} ${isAnimatingLike ? 'animate-bounce' : ''}`} />
          <span className="text-[10px] font-black uppercase tracking-widest">Heart</span>
        </button>
        <button 
          onClick={() => setShowComments(!showComments)}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all text-gray-400 hover:bg-white/5 ${showComments ? 'text-yellow-500 bg-yellow-500/5' : ''}`}
        >
          <MessageSquare size={20} className={showComments ? 'fill-yellow-500/20' : ''} />
          <span className="text-[10px] font-black uppercase tracking-widest">React</span>
        </button>
      </div>

      {/* Yield Badge */}
      <div className="px-4 py-2 bg-black/40 flex items-center justify-center gap-2 border-t border-gray-800/50">
         <Coins size={12} className="text-yellow-500 animate-pulse" />
         <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Market Value: <span className="text-yellow-500">{post.octacoinsEarned.toFixed(2)} OC Generated</span></span>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="bg-black/40 pt-2 border-t border-gray-800 animate-in slide-in-from-top-2 duration-300">
          <div className="px-4 space-y-4 mb-4 max-h-[400px] overflow-y-auto no-scrollbar pt-2">
            {post.comments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-gray-700 opacity-50">
                <MessageCircle size={32} className="mb-2" />
                <p className="text-[10px] font-black uppercase">No citizen analysis yet.</p>
              </div>
            ) : (
              post.comments.map(c => (
                <div key={c.id} className="flex gap-3 group">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${c.authorId}`} className="w-8 h-8 rounded-full border border-gray-800 bg-black" alt="avatar" />
                  <div className="flex-1">
                    <div className="bg-[#222] p-3 rounded-2xl inline-block max-w-full border border-gray-800">
                      <div className="text-[10px] font-black text-yellow-500 leading-tight mb-1 uppercase tracking-widest">{c.authorName}</div>
                      <div className="text-sm text-gray-200 leading-snug break-words">{c.text}</div>
                    </div>
                    <div className="flex gap-4 ml-2 mt-1.5 text-[9px] font-black text-gray-600 uppercase tracking-widest">
                      <button className="hover:text-red-500 transition-colors">Heart</button>
                      <button className="hover:text-white transition-colors">Reply</button>
                      <span>{new Date(c.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-3 border-t border-gray-800 bg-[#1a1a1a]">
            <form onSubmit={handleComment} className="flex items-center gap-2 bg-black/50 p-1.5 rounded-2xl border border-gray-800 focus-within:border-yellow-500 transition-all">
               <img src={user?.profilePicture} className="w-8 h-8 rounded-full ml-1" alt="me" />
               <input 
                type="text" 
                placeholder={`Replying as ${user?.accountName}...`}
                className="flex-1 bg-transparent border-none py-2 px-1 text-sm outline-none placeholder:text-gray-700 text-gray-100"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button 
                type="submit" 
                disabled={!commentText.trim()}
                className="p-2 mr-1 rounded-xl text-yellow-500 bg-yellow-500/10 hover:bg-yellow-500 hover:text-black transition-all"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
