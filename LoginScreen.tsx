import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Lock, Mail, ChevronLeft, LogIn, Sparkles, Check, Globe, Instagram, UserPlus, ArrowRight } from 'lucide-react';
import { ScreenId } from '../types';

interface LoginScreenProps {
  onNavigate: (screenId: ScreenId) => void;
  onLoginSuccess: (name: string, method: 'normal' | 'instagram') => void;
}

interface PlatformFriend {
  id: string;
  name: string;
  bio: string;
  avatar: string;
}

export default function LoginScreen({ onNavigate, onLoginSuccess }: LoginScreenProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login Form states
  const [username, setUsername] = useState('Julia Yvonne');
  const [password, setPassword] = useState('CleanLight2026');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Dual Registration States
  const [regStep, setRegStep] = useState<1 | 2 | 3>(1);
  const [regName, setRegName] = useState('Julia Yvonne'); // Normalized name to "Julia Yvonne"
  const [regEmail, setRegEmail] = useState('julia.yvonne@outlook.com');
  const [regPassword, setRegPassword] = useState('BolsiusSfeer2026');
  const [selectedPlatform, setSelectedPlatform] = useState<'normal' | 'instagram' | null>(null);
  const [selectedFriends, setSelectedFriends] = useState<string[]>([]);

  // Platform contact selections to import upon registration
  const googleContacts: PlatformFriend[] = [
    { id: 'g_1', name: 'Thomas de Boer', bio: 'Bolsius sfeerliefhebber 🕯️', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100' },
    { id: 'g_2', name: 'Laura Jansen', bio: 'Bolsius geurtjes kiezer 🌸', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120' },
    { id: 'g_3', name: 'Daan van Dijk', bio: 'Echte sfeermaker', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100' },
    { id: 'g_4', name: 'Sophie de Wilde', bio: 'Houdt van vanillegeuren 🍦', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100' },
    { id: 'g_5', name: 'Lucas Bakker', bio: 'CleanLight fanaat ⚡', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' }
  ];

  const instagramFollowers: PlatformFriend[] = [
    { id: 'i_1', name: 'Lars van Leeuwen', bio: '@lars_candle • Vanille liefhebber 🍦', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100' },
    { id: 'i_2', name: 'Bente de Kok', bio: '@bente.lights • Rustieke kaarsen 🕯️', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' },
    { id: 'i_3', name: 'Sem Verhoeven', bio: '@sem_refills • Cozy Playlists 🎵', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' },
    { id: 'i_4', name: 'Iris Warmte', bio: '@iris_cosy • Cozy herinneringen ✨', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100' },
    { id: 'i_5', name: 'Esmee Schouten', bio: '@esmee_cozy • Pure CleanLight genietster 🌸', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' }
  ];

  const availableFriends = selectedPlatform === 'instagram' ? instagramFollowers : googleContacts;

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setErrorMsg('Vul a.u.b. alle velden in.');
      return;
    }
    // Normalizing name to "Julia Yvonne" is done automatically under the hood as requested
    onLoginSuccess('Julia Yvonne', 'normal');
  };

  const handleSelectPlatform = (platform: 'normal' | 'instagram') => {
    setSelectedPlatform(platform);
    // Auto checkbox pre-select all to make onboarding lightning fast
    const friendsList = platform === 'instagram' ? instagramFollowers : googleContacts;
    setSelectedFriends(friendsList.map(f => f.id));
    setRegStep(3);
  };

  const toggleFriendSelection = (id: string) => {
    setSelectedFriends(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleFinishRegister = () => {
    // Save selected friends to custom friends list in localStorage
    const chosenFriendsData = availableFriends.filter(f => selectedFriends.includes(f.id));
    
    const formattedCustomFriends = chosenFriendsData.map(f => ({
      id: f.id,
      name: f.name,
      bio: f.bio,
      avatar: f.avatar,
      isCustom: true
    }));

    // Save so FriendsScreen.tsx can pick them up!
    localStorage.setItem('custom_friends', JSON.stringify(formattedCustomFriends));

    // Finish registration successfully with normalized user greeting
    onLoginSuccess('Julia Yvonne', selectedPlatform || 'normal');
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] p-5 relative select-none text-[#6B1E1E]">
      
      {/* Top Welcome back bar */}
      <div className="pt-2 pb-3 flex items-center justify-between">
        <div className="flex items-center">
          <button 
            onClick={() => {
              if (activeTab === 'register' && regStep > 1) {
                setRegStep((prev) => (prev - 1) as 1 | 2 | 3);
              } else {
                onNavigate(1);
              }
            }}
            className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
            id="btn_back_onboarding"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="ml-1.5 font-bold text-xs">Terug</span>
        </div>

        {/* Dynamic step labels */}
        {activeTab === 'register' && (
          <span className="bg-[#E8847A]/15 text-[#6B1E1E] text-[10px] font-extrabold px-3 py-1 rounded-full border border-[#EDE0D0]">
            Stap {regStep} van 3
          </span>
        )}
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-1 p-1 bg-[#EDE0D0]/50 rounded-2xl border border-[#6B1E1E]/5 my-3">
        <button
          onClick={() => {
            setActiveTab('login');
            setSelectedPlatform(null);
          }}
          className={`py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all focus:outline-none ${
            activeTab === 'login' 
              ? 'bg-white text-[#6B1E1E] shadow-sm' 
              : 'text-[#6B1E1E]/50 hover:text-[#6B1E1E]'
          }`}
          id="tab_opt_login"
        >
          Inloggen
        </button>
        <button
          onClick={() => {
            setActiveTab('register');
            setRegStep(1);
          }}
          className={`py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all focus:outline-none ${
            activeTab === 'register' 
              ? 'bg-white text-[#6B1E1E] shadow-sm' 
              : 'text-[#6B1E1E]/50 hover:text-[#6B1E1E]'
          }`}
          id="tab_opt_register"
        >
          Aanmelden
        </button>
      </div>

      {activeTab === 'login' ? (
        /* ================= INLOGGEN VIEW ================= */
        <div className="flex-1 flex flex-col justify-between pt-2">
          
          <div className="space-y-4">
            <div className="text-left">
              <h2 className="text-xl font-extrabold tracking-tight">Welkom terug =)</h2>
              <p className="text-[11px] text-[#6B1E1E]/70 font-semibold mt-0.5 leading-snug">
                Log in om verbinding te maken met je Bolsius sfeernetwerk.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-3.5">
              <div className="space-y-1 text-left">
                <label className="text-xs font-bold pl-1">Gebruikersnaam</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#6B1E1E]/60">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/60 hover:bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/10 focus:outline-none font-semibold"
                    id="input_username"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1 text-left">
                <label className="text-xs font-bold pl-1">Wachtwoord</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#6B1E1E]/60">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/60 hover:bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/10 focus:outline-none font-semibold"
                    id="input_password"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] px-1 font-bold">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="w-4 h-4 accent-[#6B1E1E] rounded"
                  />
                  <span>Onthoud mij</span>
                </label>
                <button
                  type="button"
                  onClick={() => alert('Recovery e-mail verzonden!')}
                  className="text-[#8B2020] hover:underline"
                >
                  Wachtwoord vergeten
                </button>
              </div>

              {errorMsg && <p className="text-xs text-red-600 font-bold">{errorMsg}</p>}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                id="btn_submit_login"
              >
                <LogIn className="w-4 h-4" />
                Inloggen
              </button>
            </form>

            <div className="flex items-center justify-center gap-2 py-1">
              <div className="h-px bg-[#6B1E1E]/10 flex-1" />
              <span className="text-[10px] text-[#6B1E1E]/40 font-black uppercase tracking-widest">Of direct gelinkt</span>
              <div className="h-px bg-[#6B1E1E]/10 flex-1" />
            </div>

            {/* Platform log-in triggers */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onLoginSuccess('Julia Yvonne', 'normal')}
                className="py-3 px-3 bg-white hover:bg-neutral-50 rounded-xl border border-neutral-200 text-xs font-bold flex items-center justify-center gap-2"
                id="btn_google_login"
              >
                <Globe className="w-4 h-4 text-blue-500" />
                Google Link
              </button>

              <button
                type="button"
                onClick={() => onLoginSuccess('Julia Yvonne', 'instagram')}
                className="py-3 px-3 bg-gradient-to-r from-red-50 to-pink-50 hover:from-red-100 hover:to-pink-100 rounded-xl border border-pink-100 text-xs font-bold flex items-center justify-center gap-2"
                id="btn_insta_login"
              >
                <Instagram className="w-4 h-4 text-pink-600" />
                Instagram Link
              </button>
            </div>
          </div>

          <p className="text-[10px] text-[#6B1E1E]/50 text-center mt-6">
            Privacybeheer & Beveiliging • Bolsius
          </p>
        </div>
      ) : (
        /* ================= REGISTREREN (AANMELDEN) FLOW ================= */
        <div className="flex-1 flex flex-col justify-between pt-1">
          <AnimatePresence mode="wait">
            
            {regStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4 text-left"
              >
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight">Nieuw Account Aanmaken</h3>
                  <p className="text-[11px] text-[#6B1E1E]/70 font-semibold leading-relaxed mt-0.5">
                    Typ je accountgegevens in om je direct aan te melden op Bolsius Connection.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold pl-1">Volledige Naam</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#6B1E1E]/60">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="Bijv. Julia Yvonne"
                        className="w-full pl-10 pr-4 py-3 bg-white/60 focus:bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/10 focus:outline-none font-semibold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold pl-1">E-mailadres</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#6B1E1E]/60">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="bijv. julia@outlook.com"
                        className="w-full pl-10 pr-4 py-3 bg-white/60 focus:bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/10 focus:outline-none font-semibold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold pl-1">Wachtwoord creëren</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#6B1E1E]/60">
                        <Lock className="w-4 h-4" />
                      </span>
                      <input
                        type="password"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white/60 focus:bg-white text-xs text-[#6B1E1E] rounded-xl border border-[#6B1E1E]/10 focus:outline-none font-semibold"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setRegStep(2)}
                  className="w-full mt-3 py-3.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow-md"
                >
                  Volgende stap
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {regStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4 text-left"
              >
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight">Koppel je Platform 🔗</h3>
                  <p className="text-[11px] text-[#6B1E1E]/70 font-semibold leading-relaxed mt-0.5">
                    Koppel je Google of Instagram account om direct je vrienden te scannen, te koppelen, en toe te voegen aan je sfeernetwerk!
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {/* Google Connection Selector option */}
                  <button
                    type="button"
                    onClick={() => handleSelectPlatform('normal')}
                    className="w-full p-4 bg-white hover:bg-neutral-50 border border-neutral-200 rounded-2xl flex items-center justify-between transition-colors shadow-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-extrabold text-xs block text-neutral-800">Google Contacten</span>
                        <span className="text-[10px] text-neutral-500 font-semibold">Importeer sfeercontacten via Google</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-400" />
                  </button>

                  {/* Instagram Connection Selector option */}
                  <button
                    type="button"
                    onClick={() => handleSelectPlatform('instagram')}
                    className="w-full p-4 bg-white hover:bg-pink-50 border border-pink-100 rounded-2xl flex items-center justify-between transition-colors shadow-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-pink-50 rounded-full flex items-center justify-center text-pink-600 shrink-0">
                        <Instagram className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-extrabold text-xs block text-neutral-800">Instagram Volgers</span>
                        <span className="text-[10px] text-neutral-500 font-semibold">Koppel @accounts van Instagram</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-400" />
                  </button>

                  {/* Skip Platform Connection Option */}
                  <button
                    onClick={() => {
                      setSelectedPlatform('normal');
                      setRegStep(3);
                    }}
                    className="w-full text-center text-xs font-bold text-[#6B1E1E]/60 hover:underline py-2 block"
                  >
                    Koppeling overslaan en handmatig doorgaan
                  </button>
                </div>
              </motion.div>
            )}

            {regStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4 text-left flex-1 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight">Koppel & Importeer Vrienden</h3>
                    <p className="text-[11px] text-[#6B1E1E]/70 font-semibold leading-snug">
                      We hebben deze actieve Bolsius-liefhebbers gevonden op jouw gekoppelde <b>{selectedPlatform === 'instagram' ? 'Instagram' : 'Google'}</b> platform! Vink aan wie je wilt toevoegen:
                    </p>
                  </div>

                  {/* Friends Selection checkbox List */}
                  <div className="border border-[#6B1E1E]/10 rounded-2xl bg-white/40 p-2 divide-y divide-[#6B1E1E]/5 max-h-56 overflow-y-auto custom-scrollbar">
                    {availableFriends.map((f) => {
                      const isChecked = selectedFriends.includes(f.id);
                      return (
                        <div 
                          key={f.id}
                          onClick={() => toggleFriendSelection(f.id)}
                          className="flex items-center justify-between p-2.5 hover:bg-white/40 cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-2.5">
                            <img src={f.avatar} alt={f.name} className="w-9 h-9 object-cover rounded-full border border-neutral-200" referrerPolicy="no-referrer" />
                            <div>
                              <span className="text-xs font-extrabold block">{f.name}</span>
                              <span className="text-[9px] text-neutral-500 line-clamp-1 leading-tight font-medium">{f.bio}</span>
                            </div>
                          </div>
                          
                          {/* Checkbox */}
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                            isChecked 
                              ? 'bg-[#6B1E1E] border-[#6B1E1E] text-white' 
                              : 'border-[#6B1E1E]/20 bg-white hover:border-[#6B1E1E]/65'
                          }`}>
                            {isChecked && <Check className="w-3.5 h-3.5" />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleFinishRegister}
                    className="w-full py-4 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow-lg"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                    Registreer & Voeg {selectedFriends.length} Vrienden Toe!
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      )}

    </div>
  );
}
