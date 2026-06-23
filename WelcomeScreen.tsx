import { motion } from 'motion/react';
import { Sparkles, Flame, MoveRight } from 'lucide-react';
import { ScreenId } from '../types';

interface WelcomeScreenProps {
  onNavigate: (screenId: ScreenId) => void;
}

export default function WelcomeScreen({ onNavigate }: WelcomeScreenProps) {
  return (
    <div className="h-full flex flex-col justify-between p-6 bg-gradient-to-b from-[#F5EDE3] via-[#EDE0D0] to-[#E8847A]/30 relative overflow-hidden select-none">
      
      {/* Decorative candles floating in background */}
      <div className="absolute top-1/2 left-1/12 w-64 h-64 bg-gradient-to-tr from-[#F0A090]/10 to-[#8B2020]/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#6B1E1E]/5 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header/Branding */}
      <div className="pt-8 flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 bg-[#6B1E1E] rounded-full flex items-center justify-center shadow-lg shadow-[#6B1E1E]/20 mb-3"
        >
          <Flame className="w-8 h-8 text-[#E8847A]" />
        </motion.div>
        
        <span className="text-xs font-semibold tracking-wider text-[#6B1E1E]/70 uppercase">
          Bolsius Connection
        </span>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center items-center text-center px-4 z-10">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-extrabold tracking-tight text-[#6B1E1E] mb-3"
        >
          Welkom =)
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm font-medium text-[#6B1E1E]/80 leading-relaxed max-w-xs"
        >
          Creëer nieuwe verbindingen en breng warmte in je leefruimte met de Bolsius CleanLight ervaring.
        </motion.p>
      </div>

      {/* Controls & Buttons */}
      <div className="pb-8 space-y-3 z-10">
        <motion.button
          onClick={() => onNavigate(2)}
          whileTap={{ scale: 0.97 }}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full py-4 px-6 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-semibold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-[#6B1E1E]/30 transition-colors duration-200"
          id="btn_register"
        >
          Aanmelden
          <MoveRight className="w-4 h-4" />
        </motion.button>

        <motion.button
          onClick={() => onNavigate(2)}
          whileTap={{ scale: 0.97 }}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full py-4 px-6 bg-transparent hover:bg-[#6B1E1E]/5 text-[#6B1E1E] font-semibold rounded-2xl border-2 border-[#6B1E1E]/30 flex items-center justify-center transition-colors duration-200"
          id="btn_login"
        >
          Inloggen
        </motion.button>

        <div className="text-center pt-2">
          <p className="text-[10px] text-[#6B1E1E]/50 font-medium">
            Samen warmte delen • Bolsius Create Connections
          </p>
        </div>
      </div>
    </div>
  );
}
