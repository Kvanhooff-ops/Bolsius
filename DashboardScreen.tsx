import { useState } from 'react';
import { Search, Flame, Music, Users, ArrowRight, CirclePlay, Sparkles, Gift, QrCode, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ScreenId } from '../types';

interface DashboardScreenProps {
  onNavigate: (screenId: ScreenId) => void;
  onTabChange: (tabId: 'home' | 'agenda' | 'scan' | 'music' | 'profile') => void;
  userName: string;
  scannedCount: number;
  onOpenWinWheelPopup: () => void;
  userPoints: number;
}

export default function DashboardScreen({ onNavigate, onTabChange, userName, scannedCount, onOpenWinWheelPopup, userPoints }: DashboardScreenProps) {
  const [showQRModal, setShowQRModal] = useState(false);
  const isMusicLocked = scannedCount < 6;
  const isMomentsLocked = scannedCount < 6;

  const getQRUrl = () => {
    const defaultUrl = "https://ais-pre-5pqqrcbkiwmd7vxhzwnqor-263551404757.europe-west3.run.app";
    if (typeof window !== 'undefined') {
      if (window.location.hostname.includes('localhost') || window.location.hostname.includes('ais-dev')) {
        return defaultUrl;
      }
      return `${window.location.protocol}//${window.location.host}`;
    }
    return defaultUrl;
  };

  const appUrl = getQRUrl();
  const qrImageSrc = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&color=6b1e1e&bgcolor=f5ede3&data=${encodeURIComponent(appUrl)}`;

  // Calculate percentage dynamically based on userPoints to keep it a unified whole
  const currentPercentage = Math.min(100, Math.round((userPoints / 500) * 100));

  const extras: {
    id: string;
    name: string;
    desc: string;
    emoji: string;
    screenId: ScreenId;
    tabId?: 'home' | 'agenda' | 'scan' | 'music' | 'profile';
  }[] = [
    {
      id: 'friends',
      name: 'Vrienden',
      desc: 'Nieuwe contacten 👥',
      emoji: '👥',
      screenId: 7,
    },
    {
      id: 'festival',
      name: 'Bolsius Deals',
      desc: 'Toffe uitjes & voordelen! 🎡',
      emoji: '🎡',
      screenId: 8,
    },
    {
      id: 'music',
      name: 'Muziek',
      desc: isMusicLocked ? 'Vergrendeld 🔒' : 'Lounge playlist 🎵',
      emoji: isMusicLocked ? '🔒' : '🎵',
      screenId: isMusicLocked ? 11 : 12,
      tabId: 'music' as const,
    },
    {
      id: 'seasons_releases',
      name: 'Seizoenen & Releases',
      desc: 'Sferen & Releases 🌸',
      emoji: '🌸',
      screenId: 6,
    },
    {
      id: 'moments',
      name: 'Momenten',
      desc: isMomentsLocked ? 'Vergrendeld 🔒' : 'Foto-editor 📸',
      emoji: isMomentsLocked ? '🔒' : '📸',
      screenId: 4,
    },
    {
      id: 'winwheel',
      name: 'Winwiel',
      desc: 'Draai & win! 🎁',
      emoji: '🎁',
      screenId: 9,
    },
    {
      id: 'game',
      name: 'Spelletje',
      desc: 'Memory paren 🧠',
      emoji: '🧠',
      screenId: 10,
    },
  ];
  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] overflow-y-auto custom-scrollbar select-none pb-20">
      
      {/* Search Header */}
      <div className="p-4 flex items-center justify-between gap-3 sticky top-0 bg-[#F5EDE3]/90 backdrop-blur-md z-10 border-b border-[#6B1E1E]/5">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[#6B1E1E]/50">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Zoek verbindingen..."
            className="w-full pl-9 pr-4 py-2 bg-[#EDE0D0]/60 hover:bg-[#EDE0D0]/90 focus:bg-white text-xs text-[#6B1E1E] placeholder-[#6B1E1E]/40 rounded-full border border-[#6B1E1E]/10 focus:outline-none transition-all duration-200 font-medium"
            id="search_dashboard"
          />
        </div>
        
        {/* Profile Avatar click leads to profile tab */}
        <button 
          onClick={() => {
            onTabChange('profile');
            onNavigate(20);
          }}
          className="w-9 h-9 rounded-full border-2 border-[#E8847A] overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#6B1E1E] transition-all"
          id="btn_dashboard_profile_avatar"
        >
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120"
            alt={userName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </button>
      </div>

      {/* Main Container */}
      <div className="px-4 py-3 space-y-5">
        
        {/* Welcome Greeting with QR presentation trigger */}
        <div className="flex items-center justify-between bg-white/45 p-3 rounded-2xl border border-[#6B1E1E]/5">
          <div>
            <h1 className="text-sm font-extrabold text-[#6B1E1E] tracking-tight">
              Hi {userName.split(' ')[0]},
            </h1>
            <p className="text-[10px] text-[#6B1E1E]/70 font-semibold leading-tight">
              Hoe is je dag? Wees welkom 🕯️
            </p>
          </div>
          <button
            onClick={() => setShowQRModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white text-[9.5px] font-black rounded-xl shadow-md transition-all cursor-pointer select-none shrink-0"
            id="btn_presentation_qr"
          >
            <QrCode className="w-3.5 h-3.5 text-[#E8847A]" />
            Scherm QR Code 📺
          </button>
        </div>

        {/* Progress Card - Bordeaux dark background */}
        <motion.div 
          className="bg-[#6B1E1E] text-white p-5 rounded-3xl shadow-xl shadow-[#6B1E1E]/15 relative overflow-hidden"
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {/* Subtle light effect */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#E8847A]/35 to-transparent rounded-full blur-xl pointer-events-none" />
          
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#8B2020] rounded-full text-[10px] font-bold tracking-wider text-[#E8847A] uppercase">
                <Sparkles className="w-3 h-3 text-[#F0A090]" />
                Level 4 Active
              </div>
              <p className="text-sm font-semibold text-white/90">
                Lekker bezig! Je bent bijna bij je doel.
              </p>
              
              <button 
                onClick={() => onNavigate(18)}
                className="inline-flex items-center gap-1.5 py-1.5 px-4 bg-[#E8847A] text-[#6B1E1E] hover:bg-white text-xs font-extrabold rounded-lg transition-all duration-200 mt-1 shadow-sm"
                id="btn_zie_credits"
              >
                Zie credits
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

             {/* SVG Progress Circle (Dynamic) */}
             <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
               <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                 {/* Background Track */}
                 <path
                   className="text-[#6B1E1E]/30"
                   strokeWidth="3"
                   stroke="currentColor"
                   fill="none"
                   d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                 />
                 {/* Process Circle */}
                 <motion.path
                   className="text-[#E8847A]"
                   strokeDasharray={`${currentPercentage}, 100`}
                   strokeWidth="3"
                   strokeLinecap="round"
                   stroke="currentColor"
                   fill="none"
                   d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                   initial={{ strokeDasharray: "0, 100" }}
                   animate={{ strokeDasharray: `${currentPercentage}, 100` }}
                   transition={{ duration: 1, ease: "easeOut" }}
                 />
               </svg>
               {/* Inner Text */}
               <div className="absolute flex flex-col items-center justify-center">
                 <span className="text-sm font-black text-white">{currentPercentage}%</span>
                 <span className="text-[7px] font-bold text-[#E8847A] uppercase tracking-wider">doel</span>
               </div>
             </div>
          </div>
        </motion.div>

        {/* 🔥 EXCLUSIEVE DAG DEAL BANNER */}
        <motion.div
          className="bg-gradient-to-r from-[#8B2020] to-[#E8847A] text-white p-4.5 rounded-3xl shadow-lg relative overflow-hidden cursor-pointer border border-white/10"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={onOpenWinWheelPopup}
          id="dag_deal_winwheel_banner"
        >
          {/* Sparkles or gift indicators */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 w-14 h-14 opacity-25 text-white pointer-events-none">
            <Gift className="w-full h-full rotate-12" />
          </div>
          
          <div className="relative z-10 space-y-1 pr-10 text-left">
            <span className="inline-flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded-full text-[8.5px] font-black uppercase tracking-wider text-[#EDE0D0]">
              <Sparkles className="w-2.5 h-2.5 text-[#E8847A]" />
              EXCLUSIEVE DAG DEAL
            </span>
            <h3 className="text-sm font-black text-white leading-tight">
              Geluksrad: Draai & win vandaag! 🔥
            </h3>
            <p className="text-[10px] text-white/95 font-medium leading-tight">
              Draai vandaag aan het Bolsius Winwiel en verover direct gratis kortingen, limited-edition kaarsen of bonusspaarpunten!
            </p>
          </div>
        </motion.div>

        {/* Section: Bolsius App Extras */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-extrabold text-[#6B1E1E] uppercase tracking-wide pl-1">
              Bolsius app extra's
            </h2>
            <span className="text-[10px] text-[#6B1E1E]/50 font-bold">7 beschikbaar</span>
          </div>

          {/* Horizontal scrollrow of 6 extras cards */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none select-none clip-x" id="extras_scroll_element">
            {extras.map((extra) => (
              <motion.div
                key={extra.id}
                onClick={() => {
                  if (extra.id === 'winwheel') {
                    onOpenWinWheelPopup();
                  } else {
                    if (extra.tabId) {
                      onTabChange(extra.tabId);
                    }
                    onNavigate(extra.screenId);
                  }
                }}
                whileTap={{ scale: 0.97 }}
                className="w-32 h-28 shrink-0 bg-[#EDE0D0]/70 p-3 rounded-2xl border border-[#6B1E1E]/10 flex flex-col justify-between cursor-pointer relative overflow-hidden group hover:bg-[#EDE0D0] transition-all"
                id={`extra_tile_${extra.id}`}
              >
                <div className="absolute top-1/2 left-1/2 w-14 h-14 bg-[#E8847A]/10 rounded-full blur-md group-hover:bg-[#E8847A]/25 transition-all pointer-events-none" />
                
                {/* Visual Avatar Emoji or badge lock bubble */}
                <div className="w-8 h-8 rounded-xl bg-white/70 flex items-center justify-center text-lg select-none shadow-xs">
                  {extra.emoji}
                </div>

                <div className="z-10 mt-1">
                  <p className="font-extrabold text-xs text-[#6B1E1E] leading-tight truncate">
                    {extra.name}
                  </p>
                  <p className="text-[8px] font-bold text-[#6B1E1E]/50 truncate mt-0.5 max-w-[100px] text-left">
                    {extra.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Brand visual showcase */}
        <div className="bg-[#EDE0D0]/40 rounded-3xl p-4 flex items-center justify-between border border-[#6B1E1E]/5">
          <div className="space-y-1 pr-1.5">
            <h3 className="text-xs font-bold text-[#6B1E1E]">CleanLight Geurkaarsen</h3>
            <p className="text-[11px] text-[#6B1E1E]/70 leading-relaxed font-medium">
              Geurkaarsen zijn speciaal ontwikkeld om een langdurige en pure aroma af te geven. Scan ze en tel je branduren op!
            </p>
          </div>
          <div className="w-14 h-14 bg-[#6B1E1E] rounded-2xl flex items-center justify-center animate-pulse-ring shrink-0">
            <Flame className="w-7 h-7 text-[#E8847A]" />
          </div>
        </div>

        {/* Tip of the day */}
        <div className="p-1 text-center">
          <p className="text-[10px] italic text-[#6B1E1E]/60">
            "Warmte deel je samen. Geef vandaag een virtueel kaarsje aan een vriend!"
          </p>
        </div>

      </div>

      {/* Dynamic Presentation QR Modal */}
      <AnimatePresence>
        {showQRModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#6B1E1E]/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-[#F5EDE3] text-[#6B1E1E] rounded-3xl p-6 w-full max-w-sm border border-[#6B1E1E]/10 shadow-2xl relative"
            >
              <button
                onClick={() => setShowQRModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-[#EDE0D0]/50 hover:bg-[#EDE0D0] transition-colors"
              >
                <X className="w-4 h-4 text-[#6B1E1E]" />
              </button>

              <div className="text-center space-y-4">
                <div className="mx-auto w-12 h-12 bg-[#6B1E1E] rounded-2xl flex items-center justify-center text-[#E8847A] shadow-md">
                  <QrCode className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-md font-extrabold tracking-tight uppercase">Presentatie QR Code</h3>
                  <p className="text-[11px] text-[#6B1E1E]/70 font-semibold">
                    Laat de klas of jury deze code scannen tijdens je presentatie om direct op te gaan in de Bolsius ervaring! 🕯️✨
                  </p>
                </div>

                {/* QR Container */}
                <div className="bg-[#FFF8EE] border border-[#6B1E1E]/10 p-4 rounded-2xl inline-block shadow-inner">
                  <img
                    src={qrImageSrc}
                    alt="Bolsius App QR Link"
                    className="w-48 h-48 mx-auto rounded-lg select-all"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-1 bg-[#EDE0D0]/40 p-2.5 rounded-xl border border-[#6B1E1E]/5 text-[10px] text-[#6B1E1E]/80 font-bold leading-normal">
                  <p className="truncate select-all">{appUrl}</p>
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(appUrl);
                    alert("App link gekopieerd naar klembord! 📋");
                  }}
                  className="w-full py-2.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-amber-50 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Kopieer app link 📋
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
