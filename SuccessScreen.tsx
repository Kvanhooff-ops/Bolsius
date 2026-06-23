import { motion } from 'motion/react';
import { Sparkles, Flame, CheckCircle, ArrowRight } from 'lucide-react';
import { ScreenId } from '../types';

interface SuccessScreenProps {
  onNavigate: (screenId: ScreenId) => void;
  onContinue: () => void;
  userName: string;
}

export default function SuccessScreen({ onNavigate, onContinue, userName }: SuccessScreenProps) {
  const firstName = userName ? userName.split(' ')[0] : "Julia";

  return (
    <div className="h-full flex flex-col justify-between p-6 bg-gradient-to-b from-[#F5EDE3] via-[#EDE0D0] to-[#E8847A]/20 relative select-none">
      
      {/* Decorative spark ripples */}
      <div className="absolute top-1/4 left-1/10 w-48 h-48 bg-amber-400/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-48 h-48 bg-[#6B1E1E]/5 rounded-full blur-2xl pointer-events-none" />

      {/* Spacing top */}
      <div className="h-4" />

      {/* Centered card content */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="bg-white p-6 rounded-3xl border border-[#6B1E1E]/10 flex flex-col items-center justify-center text-center shadow-lg max-w-sm mx-auto z-10 space-y-5"
      >
        {/* Animated Celebration Icon */}
        <div className="relative">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-16 h-16 bg-[#F5EDE3] text-[#E8847A] rounded-full flex items-center justify-center border-2 border-[#E8847A]/20"
          >
            <CheckCircle className="w-9 h-9 text-[#E8847A]" />
          </motion.div>
          {/* Flame icon floating slightly above */}
          <motion.div 
            animate={{ y: [-2, 2, -2] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="absolute -top-1 -right-1 w-6 h-6 bg-[#6B1E1E] rounded-full flex items-center justify-center text-[#E8847A]"
          >
            <Flame className="w-3.5 h-3.5" />
          </motion.div>
        </div>

        {/* Success Text */}
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-[#6B1E1E] tracking-tight">
            Gefeliciteerd {firstName}!
          </h2>
          <p className="text-xs text-[#6B1E1E]/75 leading-relaxed font-semibold">
            Je kaars is toegevoegd aan je tegoed! Je hebt zojuist <strong className="text-[#8B2020] font-black">+10 branduren</strong> en <strong className="text-[#8B2020] font-black">+50 bonuspoints</strong> verdiend op je account.
          </p>
        </div>

        {/* Small decoration divider */}
        <div className="flex items-center justify-center gap-1 text-[#E8847A]">
          <Sparkles className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Level 4 voortgang (+5%)</span>
          <Sparkles className="w-4 h-4" />
        </div>
      </motion.div>

      {/* Action Buttons area */}
      <div className="space-y-3 z-10 pb-8">
        
        {/* Bordeaux 'Verder' button */}
        <motion.button
          onClick={onContinue}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 px-6 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-md shadow-[#6B1E1E]/20 text-sm transition-colors duration-200"
          id="btn_success_continue"
        >
          Verder
          <ArrowRight className="w-4 h-4" />
        </motion.button>

        {/* Italics credit link */}
        <div className="text-center">
          <button
            onClick={() => onNavigate(18)} // Redirect to Screen 18 (Credits/Goals)
            className="text-xs font-semibold text-[#8B2020] hover:underline italic focus:outline-none"
            id="link_success_see_credits"
          >
            Klik hier om je credits te zien.
          </button>
        </div>

      </div>

    </div>
  );
}
