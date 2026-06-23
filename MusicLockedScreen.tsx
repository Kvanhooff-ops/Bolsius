import { useEffect } from 'react';
import { Lock, Flame, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface MusicLockedScreenProps {
  onNavigate: (screenId: number) => void;
  scannedCount: number;
  onSimulateScan: () => void;
}

export default function MusicLockedScreen({ onNavigate, scannedCount, onSimulateScan }: MusicLockedScreenProps) {
  const neededScans = 6;
  const currentScans = Math.min(scannedCount, neededScans);
  const percent = (currentScans / neededScans) * 100;

  // Auto navigate to music screen once limit reached
  useEffect(() => {
    if (scannedCount >= neededScans) {
      onNavigate(12); // Under the hood redirect to screen 12
    }
  }, [scannedCount, onNavigate]);

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] p-6 justify-between select-none pb-22 text-[#6B1E1E]">
      
      {/* Top Header */}
      <div className="text-center pt-2">
        <span className="text-[10px] uppercase tracking-widest text-[#6B1E1E]/50 font-black">
          Bolsius | CleanLight experience
        </span>
        <h2 className="text-sm font-black text-[#6B1E1E] mt-0.5">
          Sfeervolle playlists
        </h2>
      </div>

      {/* Main content with locked icon */}
      <div className="flex-1 flex flex-col justify-center items-center text-center px-4 space-y-5">
        
        {/* Big Lock Icon decoration */}
        <motion.div 
          initial={{ scale: 0.8, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 10 }}
          className="w-20 h-20 rounded-full bg-[#6B1E1E]/10 border-2 border-[#6B1E1E]/20 flex items-center justify-center text-[#6B1E1E]/80 relative"
        >
          <Lock className="w-9 h-9 stroke-[2.5]" />
          <span className="absolute -bottom-1 -right-1 text-xl">🔒</span>
        </motion.div>

        <div className="space-y-2">
          <h3 className="text-md font-black tracking-tight leading-snug">
            Muziek vergrendeld
          </h3>
          <p className="text-xs text-[#6B1E1E]/70 max-w-xs font-semibold leading-relaxed">
            Scan minimaal 6 kaarsen om de sfeervolle Bolsius lounge afspeellijsten en Spotify integratie vrij te spelen! Breng extra beleving in huis.
          </p>
        </div>

        {/* Progress bar info layout representing (e.g. 3/5) scans */}
        <div className="w-full max-w-xs space-y-2 bg-[#EDE0D0]/50 p-4 rounded-2xl border border-[#6B1E1E]/5 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-bold">
            <span className="text-[#6B1E1E]/60 text-left">Voortgang scanvouchers</span>
            <span className="text-[#8B2020] font-black">{currentScans}/{neededScans} kaarsen</span>
          </div>

          {/* Sizing background meter line */}
          <div className="w-full h-2 bg-[#6B1E1E]/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.4 }}
              className="h-full bg-[#E8847A]"
            />
          </div>
        </div>

      </div>

      {/* Footer screen buttons */}
      <div className="space-y-2.5">
        <button
          onClick={() => onNavigate(16)} // Link to Scan Screen (Scherm 16)
          className="w-full py-3.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-all"
          id="btn_locked_music_scan"
        >
          <Flame className="w-4 h-4 text-[#E8847A]" />
          Scan een kaars
        </button>

        <button
          onClick={onSimulateScan}
          className="w-full py-2.5 bg-white/70 hover:bg-white text-[#6B1E1E] font-bold text-[10px] uppercase tracking-wide rounded-xl border border-[#6B1E1E]/15 flex items-center justify-center gap-1 transition-all"
          id="btn_locked_music_simulate"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E8847A] animate-pulse" />
          Simuleer scan (+1 kaars)
        </button>
      </div>

    </div>
  );
}
