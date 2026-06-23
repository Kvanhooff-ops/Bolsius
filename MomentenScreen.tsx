import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Camera, Image as ImageIcon, Flame, Trash2, Check, Lock, Sparkles } from 'lucide-react';

interface Sticker {
  id: string;
  emojiOrText: string;
  x: number;
  y: number;
  type: 'emoji' | 'text';
}

interface MomentenScreenProps {
  onNavigate: (screenId: number) => void;
  scannedCount?: number;
  onSimulateScan?: () => void;
}

export default function MomentenScreen({ onNavigate, scannedCount = 10, onSimulateScan }: MomentenScreenProps) {
  const [placedStickers, setPlacedStickers] = useState<Sticker[]>([]);
  const [showSavedToast, setShowSavedToast] = useState(false);

  const neededScans = 6;
  const currentScans = Math.min(scannedCount, neededScans);
  const percent = (currentScans / neededScans) * 100;

  // Render a beautiful locked screen if scanned count is less than 6
  if (scannedCount < neededScans) {
    return (
      <div className="h-full flex flex-col bg-[#F5EDE3] p-6 justify-between select-none pb-22 text-[#6B1E1E]">
        
        {/* Top Header */}
        <div className="text-center pt-2">
          <span className="text-[10px] uppercase tracking-widest text-[#6B1E1E]/50 font-black">
            Bolsius | Sharing Moments
          </span>
          <h2 className="text-sm font-black text-[#6B1E1E] mt-0.5">
            Sfeervolle Foto-editor
          </h2>
        </div>

        {/* Main content with locked icon */}
        <div className="flex-1 flex flex-col justify-center items-center text-center px-4 space-y-5">
          
          {/* Big Lock Icon decoration with a camera outline */}
          <div className="relative">
            <motion.div 
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 10 }}
              className="w-20 h-20 rounded-full bg-[#6B1E1E]/10 border-2 border-[#6B1E1E]/20 flex items-center justify-center text-[#6B1E1E]/80"
            >
              <Camera className="w-9 h-9 stroke-[2]" />
            </motion.div>
            <span className="absolute -bottom-1.5 -right-1.5 text-2xl bg-white rounded-full p-0.5 shadow-sm">🔒</span>
          </div>

          <div className="space-y-2">
            <h3 className="text-md font-black tracking-tight leading-snug">
              Foto Momentje vergrendeld
            </h3>
            <p className="text-xs text-[#6B1E1E]/70 max-w-xs font-semibold leading-relaxed">
              Scan minimaal 6 kaarsen om de Bolsius sfeercamera en foto-editor te ontgrendelen! Deel daarna direct gezellige herinneringen met je vrienden.
            </p>
          </div>

          {/* Progress bar info layout representing (e.g. 3/6) scans */}
          <div className="w-full max-w-xs space-y-2 bg-[#EDE0D0]/50 p-4 rounded-2xl border border-[#6B1E1E]/5 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-[#6B1E1E]/60 text-left">Foto sfeer camera voortgang</span>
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
            id="btn_locked_moments_scan"
          >
            <Flame className="w-4 h-4 text-[#E8847A]" />
            Scan een kaars
          </button>

          {onSimulateScan && (
            <button
              onClick={onSimulateScan}
              className="w-full py-2.5 bg-white/70 hover:bg-white text-[#6B1E1E] font-bold text-[10px] uppercase tracking-wide rounded-xl border border-[#6B1E1E]/15 flex items-center justify-center gap-1 transition-all"
              id="btn_locked_moments_simulate"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E8847A] animate-pulse" />
              Simuleer scan (+1 kaars)
            </button>
          )}

          <button
            onClick={() => onNavigate(3)} // Back home
            className="w-full py-2 text-[#6B1E1E]/70 hover:text-[#6B1E1E] text-[10px] font-bold uppercase tracking-wide text-center"
            id="btn_locked_moments_back"
          >
            Terug naar Dashboard
          </button>
        </div>

      </div>
    );
  }

  const availableStickers = [
    { label: '🪵 Kaneel', icon: '🪵', type: 'emoji' },
    { label: '✨ TRUE JOY', icon: 'TRUE JOY', type: 'text' },
    { label: '✅ Check', icon: '✅', type: 'emoji' },
    { label: '🕯️ Kaars', icon: '🕯️', type: 'emoji' },
    { label: '🌿 Blad', icon: '🌿', type: 'emoji' },
  ];

  const handleAddSticker = (stickerItem: typeof availableStickers[0]) => {
    const newSticker: Sticker = {
      id: `sticker_${Date.now()}`,
      emojiOrText: stickerItem.icon,
      // Place with random variation near center
      x: 30 + Math.random() * 40,
      y: 30 + Math.random() * 40,
      type: stickerItem.type as 'emoji' | 'text',
    };
    setPlacedStickers((prev) => [...prev, newSticker]);
  };

  const handleClearStickers = () => {
    setPlacedStickers([]);
  };

  const handleShutterClick = () => {
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
      onNavigate(3); // Go back home
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] justify-between relative select-none pb-20">
      
      {/* Bolsius Together Gold & Salmon Header */}
      <div className="bg-[#E8847A] p-4 text-center relative shadow-md shrink-0">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => onNavigate(3)}
            className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white"
            id="momenten_back_btn"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5 justify-center flex-1">
            <Flame className="w-5 h-5 text-white" />
            <span className="text-sm font-black text-white uppercase tracking-wider">Bolsius</span>
            <span className="text-sm font-serif font-bold italic text-[#F5EDE3] tracking-wide ml-1" style={{ color: '#F5EDE3', textShadow: '0 1px 1px rgba(0,0,0,0.1)' }}>Together</span>
          </div>
          <div className="w-8 h-8" /> {/* Balance */}
        </div>
      </div>

      {/* Main editor area */}
      <div className="flex-1 px-4 py-3 flex flex-col justify-between">
        
        {/* Title */}
        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#6B1E1E]/60 mb-2">
            Momenten samen
          </h2>
        </div>

        {/* Photo Canvas viewer with dynamic sticker position overlays */}
        <div className="flex-1 w-full bg-neutral-300 rounded-3xl relative overflow-hidden shadow-inner flex flex-col items-center justify-center border border-[#6B1E1E]/10" id="photo_viewer">
          {/* Main placeholder background image */}
          <div className="absolute inset-0 bg-gradient-to-tr from-neutral-200 to-neutral-300 flex flex-col items-center justify-center p-6 text-center">
            <Camera className="w-12 h-12 text-[#6B1E1E]/20 mb-2" />
            <span className="text-xs font-bold text-[#6B1E1E]/40 uppercase tracking-widest">
              Jouw foto placeholder
            </span>
            <span className="text-[10px] text-[#6B1E1E]/30 font-medium mt-1">
              Selecteer stickers hieronder om te versieren
            </span>
          </div>

          {/* Render stickers */}
          {placedStickers.map((st) => (
            <motion.div
              drag
              dragConstraints={{ top: 10, left: 10, right: 300, bottom: 300 }}
              key={st.id}
              style={{ left: `${st.x}%`, top: `${st.y}%` }}
              className={`absolute cursor-grab active:cursor-grabbing select-none z-20 ${
                st.type === 'text' 
                  ? 'bg-white text-[#6B1E1E] px-2.5 py-1 rounded-full text-[10px] font-black tracking-wider border border-[#6B1E1E]/25 shadow-md uppercase'
                  : 'text-4xl filter drop-shadow-md'
              }`}
            >
              {st.emojiOrText}
            </motion.div>
          ))}

          {/* Top Buttons on canvas */}
          {placedStickers.length > 0 && (
            <button
              onClick={handleClearStickers}
              className="absolute top-3 right-3 p-2 bg-white/70 hover:bg-white text-[#6B1E1E] rounded-full shadow-md backdrop-blur-md transition-colors z-30"
              title="Wis alle stickers"
              id="clear_stickers_btn"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          {/* Toast feedback */}
          {showSavedToast && (
            <div className="absolute inset-0 bg-[#6B1E1E]/95 flex flex-col items-center justify-center p-4 z-40 text-center text-[#F5EDE3]">
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mb-3">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-sm font-bold">Moment opgeslagen!</h4>
              <p className="text-[10px] opacity-75 mt-1">Gedeeld met je Bolsius vrienden</p>
            </div>
          )}
        </div>

        {/* Stickers selector bar */}
        <div className="my-3">
          <span className="text-[10px] font-bold text-[#6B1E1E]/50 uppercase tracking-wider block mb-1.5 pl-1">
            Klik op een sticker om toe te voegen:
          </span>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 select-none scrollbar-none">
            {availableStickers.map((item, index) => (
              <button
                key={index}
                onClick={() => handleAddSticker(item)}
                className="shrink-0 flex flex-col items-center gap-1 p-2 bg-white hover:bg-[#EDE0D0]/40 rounded-2xl border border-[#6B1E1E]/10 transition-all flex-1 min-w-[62px]"
                id={`sticker_picker_${index}`}
              >
                <span className={`text-center ${item.type === 'text' ? 'text-[8px] font-black max-w-[50px] leading-none uppercase text-[#6B1E1E]' : 'text-xl'}`}>
                  {item.icon}
                </span>
                <span className="text-[8px] font-bold text-[#6B1E1E]/50 leading-none">
                  + Voeg toe
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer actions of editor with shutter and gallery thumbnail */}
        <div className="flex items-center justify-between px-6 pt-1 shrink-0">
          <button 
            onClick={() => onNavigate(3)}
            className="w-10 h-10 rounded-full bg-white hover:bg-[#EDE0D0]/30 border border-[#6B1E1E]/10 flex items-center justify-center text-[#6B1E1E]"
            title="Sla over / Terug"
            id="btn_skip_editor"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Big camera shutter trigger button */}
          <button
            onClick={handleShutterClick}
            className="w-14 h-14 rounded-full bg-[#6B1E1E] hover:bg-[#8B2020] border-4 border-white flex items-center justify-center text-white shadow-xl hover:scale-105 active:scale-95 transition-all"
            title="Maak foto en deel"
            id="btn_shutter_editor"
          >
            <Camera className="w-6 h-6" />
          </button>

          <button
            onClick={() => alert('Bolsius galerij geselecteerd: kies een van je opgeslagen foto\'s.')}
            className="w-10 h-10 rounded-full border border-[#6B1E1E]/10 overflow-hidden shadow-sm hover:scale-105 transition-transform"
            title="Mijn galerij"
            id="btn_gallery_editor"
          >
            <img 
              src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=120" 
              alt="Gallery thumbnail"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>
        </div>

      </div>

    </div>
  );
}
