import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Flame, Sparkles, Check, Info } from 'lucide-react';
import { ScreenId } from '../types';

interface CreditsScreenProps {
  onNavigate: (screenId: ScreenId) => void;
  scannedCount: number;
  userPoints: number;
}

export default function CreditsScreen({ onNavigate, scannedCount, userPoints }: CreditsScreenProps) {
  // Local toggles and interactivity
  const [extraPoints, setExtraPoints] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('extra_points_enabled');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });
  const [flameHours, setFlameHours] = useState<number>(60); // Achieved hours: 30, 60 or 90

  // Calculate percentage dynamically based on userPoints
  const currentPercentage = Math.min(100, Math.round((userPoints / 500) * 100));

  const handleToggleExtraPoints = () => {
    const newVal = !extraPoints;
    setExtraPoints(newVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem('extra_points_enabled', String(newVal));
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] overflow-y-auto custom-scrollbar select-none pb-22">
      
      {/* Header with Back Button */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-[#F5EDE3]/90 backdrop-blur-md z-10 border-b border-[#6B1E1E]/5">
        <div className="flex items-center">
          <button 
            onClick={() => onNavigate(3)} // Back to Home Dashboard
            className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
            id="btn_back_dashboard"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="ml-2 font-bold text-sm text-[#6B1E1E]">Terug naar Home</span>
        </div>
        <span className="text-xs font-extrabold text-[#6B1E1E]">Mijn Credits</span>
      </div>

      <div className="p-4 space-y-5">
        
        {/* Large Progress Circle - Salmon and White design */}
        <div className="bg-white p-6 rounded-3xl border border-[#6B1E1E]/10 flex flex-col items-center justify-center text-center shadow-sm">
          <div className="relative w-40 h-40 flex items-center justify-center mb-4">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              {/* Background circular track */}
              <circle
                cx="18"
                cy="18"
                r="15.915"
                className="text-[#F5EDE3]"
                strokeWidth="2.5"
                stroke="currentColor"
                fill="none"
              />
              {/* Foreground progress circle (Salmon colored) */}
              <motion.circle
                cx="18"
                cy="18"
                r="15.915"
                className="text-[#E8847A]"
                strokeDasharray={`${currentPercentage}, 100`}
                strokeWidth="2.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                initial={{ strokeDasharray: "0, 100" }}
                animate={{ strokeDasharray: `${currentPercentage}, 100` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </svg>
            
            {/* Center Content */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-[#6B1E1E] tracking-tight">
                {currentPercentage}%
              </span>
              <span className="text-[10px] font-bold text-[#E8847A] uppercase tracking-wider">
                Doel Bereikt
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5EDE3] rounded-full text-xs font-bold text-[#6B1E1E]">
            <Sparkles className="w-3.5 h-3.5 text-[#E8847A]" />
            <span>{userPoints} / 500 punten gespaard</span>
          </div>
        </div>

        {/* Extra Points Toggle Card */}
        <div className="bg-white p-4 rounded-2xl border border-[#6B1E1E]/10 flex items-center justify-between shadow-sm">
          <div className="space-y-0.5">
            <span className="text-xs font-extrabold text-[#6B1E1E]">
              Extra punten activeren
            </span>
            <p className="text-[10px] font-medium text-[#6B1E1E]/60 max-w-[200px]">
              Koppel je account om tot 5% extra voortgangsbonus te ontvangen.
            </p>
          </div>
          
          {/* Custom iOS look-alike Toggle */}
          <button 
            onClick={handleToggleExtraPoints}
            className={`w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none flex items-center p-0.5 ${extraPoints ? 'bg-[#E8847A]' : 'bg-neutral-200'}`}
            id="toggle_extra_points"
          >
            <motion.div 
              layout 
              className="w-5 h-5 bg-white rounded-full shadow-md"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
        </div>

        {/* Goals Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-[#6B1E1E] tracking-wide uppercase pl-1">
              Je Goals
            </h3>
            <span className="text-[10px] text-[#6B1E1E]/50 font-semibold">2 Doelen actief</span>
          </div>

          {/* Goal 1: Scan 20 vouchers */}
          <div className="bg-white p-4.5 rounded-2xl border border-[#6B1E1E]/10 space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-xs text-[#6B1E1E]">Scan 20 vouchers</p>
                <span className="text-[9px] font-medium text-[#6B1E1E]/50 block">Scan QR-codes op Bolsius refills</span>
              </div>
              <span className="text-xs font-extrabold text-[#E8847A] px-2 py-0.5 bg-[#F5EDE3] rounded-md">
                {scannedCount}/20 gescand
              </span>
            </div>

            {/* Progress Bar Container */}
            <div className="space-y-1">
              <div className="h-2.5 w-full bg-[#F5EDE3] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#E8847A] rounded-full transition-all duration-500" 
                  style={{ width: `${(scannedCount / 20) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-[8px] font-bold text-[#6B1E1E]/40 uppercase tracking-wider">
                <span>Start</span>
                <span>Helft</span>
                <span>Voltooid</span>
              </div>
            </div>
          </div>

          {/* Goal 2: Branduren */}
          <div className="bg-white p-4.5 rounded-2xl border border-[#6B1E1E]/10 space-y-3 shadow-sm">
            <div>
              <p className="font-bold text-xs text-[#6B1E1E]">Aantal branduren Bolsius kaars</p>
              <span className="text-[9px] font-medium text-[#6B1E1E]/50 block">Verzamel uren door CleanLight kaarsen te branden</span>
            </div>

            {/* Flame hour cards */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              {([30, 60, 90] as const).map((hours) => {
                const isActive = flameHours >= hours;
                return (
                  <button
                    key={hours}
                    onClick={() => setFlameHours(hours)}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all focus:outline-none ${
                      isActive 
                        ? 'bg-[#6B1E1E] border-[#6B1E1E] text-white shadow-sm' 
                        : 'bg-white border-[#6B1E1E]/10 hover:border-[#6B1E1E]/30 text-[#6B1E1E]/40'
                    }`}
                    id={`btn_flame_goal_${hours}`}
                  >
                    <Flame className={`w-5 h-5 ${isActive ? 'text-[#E8847A]' : 'text-[#6B1E1E]/30'}`} />
                    <span className="text-xs font-black">{hours} u</span>
                    <span className={`text-[7px] font-bold uppercase tracking-wider ${isActive ? 'text-[#E8847A]' : 'text-[#6B1E1E]/40'}`}>
                      {isActive ? 'Behaald' : 'Te gaan'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
