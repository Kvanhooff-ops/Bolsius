import React, { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Search, UserPlus, Check, Share2, MessageCircle, Instagram, Sparkles, Plus, Info, Trash2 } from 'lucide-react';

interface FriendsScreenProps {
  onNavigate: (screenId: number) => void;
  loginMethod: 'normal' | 'instagram';
  onStartChat?: (name: string, avatar: string) => void;
}

interface UserProfile {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  isCustom?: boolean;
}

export default function FriendsScreen({ onNavigate, loginMethod, onStartChat }: FriendsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  // Pre-connect Thomas de Boer (u_1), Laura Jansen (u_2), and Lars (insta_1) to show direct chat availability
  const [connectedIds, setConnectedIds] = useState<string[]>(['u_1', 'u_2', 'insta_1']);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showToolsPanel, setShowToolsPanel] = useState(false);

  // Custom tool state inputs
  const [newFriendName, setNewFriendName] = useState('');
  const [newFriendBio, setNewFriendBio] = useState('Houdt van sfeer en geuren 🌸');
  const [newFriendAvatar, setNewFriendAvatar] = useState('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100');

  // Load friends depending on loginMethod + custom manually added friends
  const [normalFriends, setNormalFriends] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('custom_friends');
    const customList = saved ? JSON.parse(saved) : [];
    const filteredCustom = customList.filter((f: any) => !f.id.startsWith('i_'));
    
    const baseList = [
      { id: 'u_1', name: 'Thomas de Boer', bio: 'Laat de avond maar gezellig worden 🕯️', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100' },
      { id: 'u_2', name: 'Laura Jansen', bio: 'Bolsius geurtjes kiezer 🌸', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120' },
      { id: 'u_3', name: 'Daan van Dijk', bio: 'Echte sfeermaker', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100' },
      { id: 'u_4', name: 'Anouk Hendriks', bio: 'Lover of warm designs and cozy lights', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=100' }
    ];

    return [...baseList, ...filteredCustom];
  });

  const [instagramFriends, setInstagramFriends] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('custom_friends');
    const customList = saved ? JSON.parse(saved) : [];
    const filteredCustom = customList.filter((f: any) => f.id.startsWith('i_'));

    const baseList = [
      { id: 'insta_1', name: 'Lars van Leeuwen', bio: '@lars_candle • Gezellige vanillegeuren liefhebber 🍦', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100' },
      { id: 'insta_2', name: 'Bente de Kok', bio: '@bente.lights • Altijd rustieke bordeauxrode kaarsen 🕯️', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' },
      { id: 'insta_3', name: 'Sem Verhoeven', bio: '@sem_refills • Sfeervolle CleanLight playlists 🎵', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' },
      { id: 'insta_4', name: 'Iris Warmte', bio: '@iris_cosy • Cozy herinneringen en lekkere hapjes ✨', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100' }
    ];

    return [...baseList, ...filteredCustom];
  });

  // Automatically pre-connect any platform-imported custom friends so they are chat-ready!
  useEffect(() => {
    const saved = localStorage.getItem('custom_friends');
    if (saved) {
      const customList = JSON.parse(saved);
      const customIds = customList.map((f: any) => f.id);
      setConnectedIds(prev => {
        const unique = new Set([...prev, ...customIds]);
        return Array.from(unique);
      });
    }
  }, []);

  // Pick suggestions depending on login selection
  const suggestions: UserProfile[] = loginMethod === 'instagram' ? [
    { id: 's_insta_1', name: 'Esmee Schouten', bio: '@esmee_cozy • Pure CleanLight genietster', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 's_insta_2', name: 'Kevin Vlam', bio: '@kevin_fire • Avond vuur & sfeer vlogger', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100' }
  ] : [
    { id: 's_1', name: 'Sophie de Wilde', bio: 'Houdt van vanillegeuren 🍦', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100' },
    { id: 's_2', name: 'Lucas Bakker', bio: 'CleanLight fanaat', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' },
    { id: 's_3', name: 'Emma Visser', bio: 'Gezelligheid & kaarsjes', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' }
  ];

  const activeFriendList = loginMethod === 'instagram' ? instagramFriends : normalFriends;

  const handleConnect = (id: string) => {
    setConnectedIds(prev => 
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const filteredUsers = activeFriendList.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.bio.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const triggerInvite = () => {
    setShowInviteModal(true);
    setTimeout(() => {
      setShowInviteModal(false);
    }, 4000);
  };

  // Add a brand new friend manually through our tools panel
  const handleAddNewFriend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFriendName.trim()) return;

    const newFriendObj: UserProfile = {
      id: `custom_${Date.now()}`,
      name: newFriendName,
      bio: newFriendBio,
      avatar: newFriendAvatar,
      isCustom: true
    };

    const updated = [...normalFriends, newFriendObj];
    setNormalFriends(updated);
    localStorage.setItem('custom_friends', JSON.stringify(updated.filter(f => f.isCustom)));

    // Auto connect with them
    setConnectedIds(prev => [...prev, newFriendObj.id]);

    // Reset fields
    setNewFriendName('');
    alert(`Succesvol toegevoegd en geconnect met Bolsius-vriend: ${newFriendName}!`);
  };

  // Generate 3 sample friends instantly
  const handleSimulateAutoFriends = () => {
    const mockCreated: UserProfile[] = [
      { id: `custom_auto_1_${Date.now()}`, name: 'Jasper de Graaf', bio: 'Sfeerbeheerder & houten lonten fanator 🪵', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100', isCustom: true },
      { id: `custom_auto_2_${Date.now()}`, name: 'Marije van de Berg', bio: 'Altijd lavendelgeur bij het studeren 💜', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100', isCustom: true },
      { id: `custom_auto_3_${Date.now()}`, name: 'Fleur Lindeman', bio: 'Organiseert Bolsius winter-dates ❄️🕯️', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100', isCustom: true }
    ];

    const updated = [...normalFriends, ...mockCreated];
    setNormalFriends(updated);
    localStorage.setItem('custom_friends', JSON.stringify(updated.filter(f => f.isCustom)));

    // Connect them
    setConnectedIds(prev => [...prev, ...mockCreated.map(m => m.id)]);
    alert('3 Sfeervolle proefvrienden succesvol gegenereerd en toegevoegd aan je lijst!');
  };

  // Delete custom friends
  const handleDeleteCustomFriend = (id: string, name: string) => {
    if (confirm(`Weet je zeker dat je ${name} wilt verwijderen?`)) {
      const updated = normalFriends.filter(f => f.id !== id);
      setNormalFriends(updated);
      localStorage.setItem('custom_friends', JSON.stringify(updated.filter(f => f.isCustom)));
      setConnectedIds(prev => prev.filter(cId => cId !== id));
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] overflow-y-auto custom-scrollbar select-none pb-20 text-[#6B1E1E]">
      
      {/* Header bar */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-[#F5EDE3]/90 backdrop-blur-md z-10 border-b border-[#6B1E1E]/5">
        <button 
          onClick={() => onNavigate(3)}
          className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
          id="btn_friends_back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-sm text-[#6B1E1E]">
          {loginMethod === 'instagram' ? 'Instagram Connecties' : 'Vrienden maken'}
        </span>
        <button 
          onClick={() => onNavigate(13)}
          className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors relative"
          id="btn_friends_to_messages"
          title="Berichten inbox"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#E8847A] rounded-full animate-ping" />
        </button>
      </div>

      <div className="p-4 space-y-4 text-left">
        {/* Top welcome banner */}
        <div className="p-4 bg-white rounded-2xl border border-[#6B1E1E]/10 space-y-2 relative overflow-hidden">
          {loginMethod === 'instagram' ? (
            <>
              <div className="absolute right-3 top-3 w-8 h-8 bg-gradient-to-tr from-[#f9ce3f] via-[#e1306c] to-[#833ab4] rounded-full flex items-center justify-center text-white">
                <Instagram className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-black flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#E8847A]" />
                Instagram Gelinkt!
              </h3>
              <p className="text-[11px] font-semibold text-[#6B1E1E]/75 leading-relaxed">
                Je bent ingelogd met Instagram. We tonen hier automatisch jouw Instagram volgers die ook de Bolsius Connections app gebruiken!
              </p>
            </>
          ) : (
            <>
              <h3 className="text-sm font-black flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#E8847A]" />
                Bolsius Connections
              </h3>
              <p className="text-[11px] font-semibold text-[#6B1E1E]/75 leading-relaxed">
                Verbind handmatig met vrienden, scan kaarsen samen, of gebruik onze **Vrienden Tools** hieronder om direct contacten te simuleren!
              </p>
            </>
          )}
        </div>

        {/* Suggesties Voor Jou Panel (Horizontal scrolling) */}
        <div className="space-y-2">
          <span className="text-[10px] font-bold text-[#6B1E1E]/50 uppercase tracking-widest pl-1">
            Suggesties voor jou
          </span>
          
          <div className="flex gap-3 overflow-x-auto pb-1.5 scrollbar-none select-none">
            {suggestions.map((sug) => {
              const connected = connectedIds.includes(sug.id);
              return (
                <div
                  key={sug.id}
                  className="shrink-0 w-44 p-4 bg-white rounded-2xl border border-[#6B1E1E]/10 flex flex-col items-center text-center space-y-2.5 shadow-xs"
                  id={`friend_suggestion_card_${sug.id}`}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-[#6B1E1E]/15">
                    <img src={sug.avatar} alt={sug.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black truncate max-w-[130px]">{sug.name}</h4>
                    <p className="text-[9px] text-[#6B1E1E]/60 max-w-[130px] truncate leading-normal font-bold">
                      {sug.bio}
                    </p>
                  </div>
                  <button
                    onClick={() => handleConnect(sug.id)}
                    className={`w-full py-1.5 px-3 rounded-xl text-[10px] font-black transition-all flex items-center justify-center gap-1.5 focus:outline-none ${
                      connected 
                        ? 'bg-[#EDE0D0] text-[#6B1E1E]' 
                        : 'bg-[#6B1E1E] text-white hover:bg-[#8B2020]'
                    }`}
                    id={`connect_sug_btn_${sug.id}`}
                  >
                    {connected ? (
                      <>
                        <Check className="w-3 h-3 text-[#E8847A]" />
                        Verbonden
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-3 h-3" />
                        Verbinden
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Normal Mode Tools Accordion option */}
        {loginMethod === 'normal' && (
          <div className="bg-[#EDE0D0]/50 rounded-2xl border border-[#6B1E1E]/10 p-2.5 space-y-2">
            <button
              onClick={() => setShowToolsPanel(!showToolsPanel)}
              className="w-full flex items-center justify-between text-xs font-black uppercase tracking-wider text-[#6B1E1E] pl-1 py-1 focus:outline-none"
              id="btn_toggle_friends_tools"
            >
              <span className="flex items-center gap-1.5">
                🛠️ Vrienden Tools Optie
              </span>
              <span className="text-[10px] font-bold text-[#E8847A]">
                {showToolsPanel ? 'Verberg' : 'Toon tools'}
              </span>
            </button>

            <AnimatePresence>
              {showToolsPanel && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-3 pt-2 border-t border-[#6B1E1E]/10"
                >
                  <p className="text-[10px] font-semibold text-[#6B1E1E]/75 leading-relaxed pl-1">
                    Gebruik deze tools om vliegensvlug extra vrienden toe te voegen aan je Bolsius Connections database!
                  </p>

                  <div className="grid grid-cols-1 gap-2.5">
                    {/* Auto Simulator buttons */}
                    <button
                      type="button"
                      onClick={handleSimulateAutoFriends}
                      className="w-full py-2 px-3.5 bg-[#6B1E1E] text-white hover:bg-[#8B2020] text-[10px] font-black uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Bliksem snelle proefvrienden (Genereer 3)
                    </button>

                    {/* Manual create friend form */}
                    <form onSubmit={handleAddNewFriend} className="bg-white p-3 rounded-xl space-y-3 border border-[#6B1E1E]/10">
                      <span className="text-[9px] font-black uppercase tracking-widest text-[#E8847A] block">
                        Handmatig toevoegen:
                      </span>

                      <div className="space-y-2">
                        <div>
                          <label className="text-[9px] font-black text-[#6B1E1E]/60 block mb-0.5">Naam:</label>
                          <input
                            type="text"
                            placeholder="Bijv. Mark de Koning"
                            value={newFriendName}
                            onChange={(e) => setNewFriendName(e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs font-semibold bg-[#F5EDE3]/60 focus:bg-white text-[#6B1E1E] rounded-lg border border-[#6B1E1E]/10 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[9px] font-black text-[#6B1E1E]/60 block mb-0.5">Bio / Sfeerzin:</label>
                          <input
                            type="text"
                            placeholder="Bijv. CleanLight sfeerliefhebber"
                            value={newFriendBio}
                            onChange={(e) => setNewFriendBio(e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs font-semibold bg-[#F5EDE3]/60 focus:bg-white text-[#6B1E1E] rounded-lg border border-[#6B1E1E]/10 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[9px] font-black text-[#6B1E1E]/60 block mb-0.5">Avatar stijl:</label>
                          <select
                            value={newFriendAvatar}
                            onChange={(e) => setNewFriendAvatar(e.target.value)}
                            className="w-full px-2 py-1 text-xs font-semibold bg-[#F5EDE3]/60 text-[#6B1E1E] rounded-lg border border-[#6B1E1E]/10 focus:outline-none"
                          >
                            <option value="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100">Zakelijk Rustig</option>
                            <option value="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100">Elegant Glimlachend</option>
                            <option value="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100">Sportief Vrolijk</option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={!newFriendName.trim()}
                        className="w-full py-1.5 bg-[#E8847A] text-white hover:bg-[#F0A090] text-[9px] font-black uppercase tracking-wider rounded-lg transition-all focus:outline-none disabled:opacity-50"
                      >
                        + Vriend Toevoegen
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Search input for list */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[#6B1E1E]/55">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Zoek gebruikers..."
            className="w-full pl-9 pr-4 py-2 bg-[#EDE0D0]/50 hover:bg-[#EDE0D0]/90 focus:bg-white text-xs text-[#6B1E1E] placeholder-[#6B1E1E]/40 rounded-full border border-[#6B1E1E]/15 focus:outline-none transition-all font-medium"
            id="search_friends_list"
          />
        </div>

        {/* Whatsapp Invite Share link button */}
        <button
          onClick={triggerInvite}
          className="w-full py-3 px-4 bg-[#25D366] text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-md hover:bg-[#20ba59] transition-all active:scale-[0.98]"
          id="btn_whatsapp_invite"
        >
          <MessageCircle className="w-5 h-5 fill-white stroke-none" />
          Nodig vrienden uit via WhatsApp
        </button>

        {/* List of active profiles */}
        <div className="space-y-2 pt-1.5">
          <span className="text-[10px] font-bold text-[#6B1E1E]/50 uppercase tracking-widest pl-1">
            {loginMethod === 'instagram' ? 'Gekoppelde Instagram Vrienden' : 'Bolsius Connections Vrienden'}
          </span>

          <div className="divide-y divide-[#6B1E1E]/10 bg-white/40 rounded-2xl border border-[#6B1E1E]/5 p-2 space-y-1">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => {
                const connected = connectedIds.includes(user.id);
                return (
                  <div
                    key={user.id}
                    className="p-3 flex items-center justify-between gap-3"
                    id={`user_item_${user.id}`}
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-[#6B1E1E]/10 shrink-0">
                      <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <h5 className="text-xs font-extrabold truncate text-[#6B1E1E]">
                          {user.name}
                        </h5>
                        {loginMethod === 'instagram' && (
                          <Instagram className="w-3 h-3 text-[#E8847A] shrink-0" />
                        )}
                      </div>
                      <p className="text-[10px] text-[#6B1E1E]/60 truncate leading-tight font-medium">
                        {user.bio}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleConnect(user.id)}
                        className={`py-1.5 px-3 rounded-lg text-[9px] font-bold transition-all ${
                          connected 
                            ? 'bg-[#EDE0D0] text-[#6B1E1E]' 
                            : 'bg-[#6B1E1E] hover:bg-[#8B2020] text-white'
                        }`}
                        id={`connect_btn_${user.id}`}
                      >
                        {connected ? 'Verbonden ✓' : 'Verbind'}
                      </button>

                      {connected && onStartChat && (
                        <button
                          onClick={() => onStartChat(user.name, user.avatar)}
                          className="py-1.5 px-2 bg-[#E8847A] hover:bg-[#f3958c] text-white text-[9px] font-black rounded-lg transition-all flex items-center gap-1"
                          id={`chat_btn_${user.id}`}
                          title="Start sfeervolle chat"
                        >
                          <MessageCircle className="w-3 h-3 fill-current" />
                          Chat
                        </button>
                      )}

                      {user.isCustom && (
                        <button
                          onClick={() => handleDeleteCustomFriend(user.id, user.name)}
                          className="p-1.5 text-red-700 bg-red-100 hover:bg-red-200 rounded-lg transition-colors"
                          title="Vriend verwijderen"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center text-[#6B1E1E]/50 text-xs font-bold">
                Geen connecties gevonden.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating share link simulated success toast */}
      <AnimatePresence>
        {showInviteModal && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] bg-white/95 backdrop-blur-md rounded-3xl p-5 border border-[#6B1E1E]/10 flex flex-col items-center justify-center text-center shadow-2xl z-40 space-y-3.5"
          >
            <div className="w-10 h-10 bg-[#25D366]/10 rounded-full flex items-center justify-center text-[#25D366]">
              <Share2 className="w-5 h-5 animate-bounce" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-black text-[#6B1E1E]">WhatsApp deellink gekopieerd!</h4>
              <p className="text-[10px] text-[#6B1E1E]/80 leading-normal font-semibold">
                "Hey! Download de Bolsius Connect app om samen kaarsen te branden en gezellige momenten te delen: bolsius.example.com/invite"
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
