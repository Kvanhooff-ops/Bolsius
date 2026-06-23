import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Gift, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';

interface WinWheelScreenProps {
  onNavigate: (screenId: number) => void;
  onPrizeWon?: (prizeText: string) => void;
}

export default function WinWheelScreen({ onNavigate, onPrizeWon }: WinWheelScreenProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [prizeIndex, setPrizeIndex] = useState<number | null>(null);
  const [showPrizeModal, setShowPrizeModal] = useState(false);

  // Daily cooldown state
  const [lastSpinTime, setLastSpinTime] = useState<number>(() => {
    const saved = localStorage.getItem('last_spin_time');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [timeRemaining, setTimeRemaining] = useState<number>(0);

  useEffect(() => {
    const checkTime = () => {
      if (!lastSpinTime) {
        setTimeRemaining(0);
        return;
      }
      const now = Date.now();
      const cooldown = 24 * 60 * 60 * 1000; // 24 hours
      const elapsed = now - lastSpinTime;
      const remaining = cooldown - elapsed;
      if (remaining > 0) {
        setTimeRemaining(Math.ceil(remaining / 1000));
      } else {
        setTimeRemaining(0);
      }
    };

    checkTime();
    const interval = setInterval(checkTime, 1000);
    return () => clearInterval(interval);
  }, [lastSpinTime]);

  const formatCooldown = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h}u ${m}m ${s}s`;
  };

  const handleResetCooldownForTesting = () => {
    localStorage.removeItem('last_spin_time');
    setLastSpinTime(0);
    setTimeRemaining(0);
    alert('Test-enabler: Geluksrad timer gereset! Je kan nu direct weer draaien.');
  };

  const prizes = [
    { text: '10% korting', color: '#6B1E1E', textColor: '#FFFFFF' },
    { text: 'Gratis kaars', color: '#EDE0D0', textColor: '#6B1E1E' },
    { text: 'Dubbele punten', color: '#F0A090', textColor: '#6B1E1E' },
    { text: 'Niets', color: '#E8847A', textColor: '#FFFFFF' },
    { text: 'Limited edition', color: '#FFFFFF', textColor: '#6B1E1E' },
    { text: '€5 tegoed', color: '#8B2020', textColor: '#FFFFFF' },
  ];

  const handleSpin = () => {
    if (isSpinning || timeRemaining > 0) return;

    setIsSpinning(true);
    setPrizeIndex(null);
    setShowPrizeModal(false);

    // Save timestamp of this spin instantly
    const now = Date.now();
    localStorage.setItem('last_spin_time', String(now));
    setLastSpinTime(now);

    // Pick a random slice index out of 6
    const pickedIndex = Math.floor(Math.random() * 6);
    
    // Calculate final rotation.
    // Ensure it rotates at least 5 full circles (1800 deg) plus slice specific offset.
    // Slices are laid counter-clockwise. To stop on a slice:
    // Slice 0 represents top if pointer is top. Let's do a basic offset calculation.
    const sliceAngle = 360 / 6;
    // Align pointer to top (270 deg usually, or let's just make it stop reliably)
    const extraAngle = 360 - (pickedIndex * sliceAngle) - (sliceAngle / 2);
    const newRotation = rotation + 1800 + extraAngle + (360 - (rotation % 360));
    
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setPrizeIndex(pickedIndex);
      setShowPrizeModal(true);
      if (onPrizeWon) {
        onPrizeWon(prizes[pickedIndex].text);
      }
    }, 4500); // match transition timing of 4s or 4.5s
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] justify-between relative select-none pb-20 text-[#6B1E1E]">
      
      {/* Header Bar */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-[#F5EDE3]/90 backdrop-blur-md z-10 border-b border-[#6B1E1E]/5 shrink-0">
        <button 
          onClick={() => onNavigate(3)}
          className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
          id="btn_winwiel_back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-sm text-[#6B1E1E]">Draai & win!</span>
        <div className="w-8 h-8 flex items-center justify-center">
          <Gift className="w-4 h-4 text-[#E8847A]" />
        </div>
      </div>

      <div className="flex-1 px-4 py-3 flex flex-col justify-around items-center">
        
        {/* Title text */}
        <div className="text-center space-y-1">
          <h2 className="text-lg font-black tracking-tight flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#E8847A]" />
            Draai aan het rad!
          </h2>
          <p className="text-xs text-[#6B1E1E]/70 max-w-xs font-semibold leading-relaxed">
            Draai dagelijks aan het rad voor extra punten, vouchers of exclusieve limited edition geuren!
          </p>
          {timeRemaining > 0 && (
            <div className="mt-2 bg-[#8B2020]/10 border border-[#8B2020]/20 px-3 py-1.5 rounded-xl inline-flex items-center gap-2 text-[#8B2020] text-[10.5px] font-bold">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Volgende gratis draai over: {formatCooldown(timeRemaining)}</span>
            </div>
          )}
        </div>

        {/* The Win Wheel assembly spinner container wrapper */}
        <div className="relative w-64 h-64 flex items-center justify-center my-4 pr-1">
          {/* Wheel stand/background shadow */}
          <div className="absolute inset-0 bg-[#6B1E1E]/5 rounded-full blur-xl filter scale-105 pointer-events-none" />
          
          {/* Top Indicator pin arrow */}
          <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-6 h-8 z-30 drop-shadow-md filter pointer-events-none flex flex-col items-center">
            {/* Red plastic needle pin */}
            <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-[#8B2020]" />
            <div className="w-2.5 h-2.5 bg-white border border-[#6B1E1E]/20 rounded-full mt-[-8px] shadow-sm" />
          </div>

          {/* Core SVG rotating wheel component details */}
          <div 
            style={{ 
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning ? 'transform 4.5s cubic-bezier(0.1, 0.8, 0.1, 1)' : 'none'
            }}
            className="w-full h-full rounded-full border-8 border-[#6B1E1E] overflow-hidden shadow-2xl relative select-none"
            id="svg_winwheel_component"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {prizes.map((prize, i) => {
                const angle = 60;
                const startAngle = i * angle;
                const endAngle = (i + 1) * angle;

                // SVG Arc computation formula paths
                const radStart = (startAngle - 90) * Math.PI / 180;
                const radEnd = (endAngle - 90) * Math.PI / 180;
                
                const x1 = 50 + 50 * Math.cos(radStart);
                const y1 = 50 + 50 * Math.sin(radStart);
                const x2 = 50 + 50 * Math.cos(radEnd);
                const y2 = 50 + 50 * Math.sin(radEnd);

                // Middle point of wedge path for printing labels
                const labelAngle = startAngle + angle / 2 - 90;
                const radLabel = labelAngle * Math.PI / 180;
                const lx = 50 + 32 * Math.cos(radLabel);
                const ly = 50 + 32 * Math.sin(radLabel);

                return (
                  <g key={i}>
                    {/* Wedge segment slice path */}
                    <path
                      d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                      fill={prize.color}
                      stroke="#6B1E1E"
                      strokeWidth="0.5"
                    />
                    
                    {/* Rotated text label inside the wedge */}
                    <text
                      x={lx}
                      y={ly}
                      fill={prize.textColor}
                      fontSize="3.8"
                      fontWeight="900"
                      textAnchor="middle"
                      transform={`rotate(${labelAngle + 90}, ${lx}, ${ly})`}
                      className="font-sans uppercase tracking-[0.05em] pointer-events-none"
                    >
                      {prize.text}
                    </text>
                  </g>
                );
              })}
              
              {/* Inner bronze hub circle */}
              <circle cx="50" cy="50" r="8" fill="#6B1E1E" stroke="#EDE0D0" strokeWidth="2" />
              <circle cx="50" cy="50" r="3" fill="#E8847A" />
            </svg>
          </div>
        </div>

        {/* Spin action trigger button */}
        <div className="flex flex-col items-center gap-2 w-full">
          <button
            onClick={handleSpin}
            disabled={isSpinning || timeRemaining > 0}
            className={`py-3.5 px-8 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-lg w-full max-w-[260px] ${
              isSpinning || timeRemaining > 0
                ? 'bg-[#EDE0D0] text-[#6B1E1E]/40 cursor-not-allowed shadow-none border border-[#6B1E1E]/10' 
                : 'bg-[#6B1E1E] hover:bg-[#8B2020] text-white active:scale-95 shadow-[#6B1E1E]/25'
            }`}
            id="btn_dspin"
          >
            <RefreshCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            {isSpinning ? 'Kiezen...' : timeRemaining > 0 ? 'Morgen weer!' : 'Draai & win!'}
          </button>

          {/* Test helper button for quick validation */}
          {timeRemaining > 0 && (
            <button
              onClick={handleResetCooldownForTesting}
              className="text-[9px] font-black text-[#E8847A] hover:underline uppercase tracking-widest mt-1 opacity-80 hover:opacity-100 transition-opacity"
              id="btn_reset_spin_timer"
            >
              ⚡ Sneltijd spoelen (reset timer voor testen)
            </button>
          )}
        </div>

      </div>

      {/* Pop-up showing the prize on stopping matching requirements */}
      <AnimatePresence>
        {showPrizeModal && prizeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#6B1E1E]/85 backdrop-blur-xs flex items-center justify-center z-50 p-6"
            onClick={() => setShowPrizeModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F5EDE3] text-[#6B1E1E] p-6 rounded-[32px] text-center border-2 border-[#E8847A] shadow-2xl max-w-sm space-y-4 relative overflow-hidden"
              id="prize_won_modal"
            >
              {/* Celebratory stars confetti effect */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-2xl opacity-10 font-bold select-none leading-none">
                ✨   🥳   🎉   🕯️   🌟
              </div>

              <div className="w-14 h-14 bg-[#E8847A]/20 rounded-full flex items-center justify-center mx-auto text-2xl">
                🎁
              </div>

              <div className="space-y-1 relative z-10">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#E8847A]">Gefeliciteerd!</span>
                <h3 className="text-xl font-extrabold">Je wint:</h3>
                
                {/* Won Reward Display Banner text */}
                <div className="my-3.5 py-2.5 px-4 bg-[#6B1E1E] text-white rounded-xl inline-block font-black text-sm shadow-md uppercase tracking-wide">
                  {prizes[prizeIndex].text}
                </div>

                <p className="text-xs text-[#6B1E1E]/70 max-w-xs leading-normal font-semibold">
                  {prizeIndex === 3 
                    ? 'Helaas, de vlam ging uit! Geen zorgen, scan morgen weer een kaars om opnieuw te draaien!' 
                    : 'De prijs is toegevoegd aan je profiel voucher hub! Wissel deze in bij je eerstvolgende Bolsius refill bestelling.'
                  }
                </p>
              </div>

              <button
                onClick={() => {
                  setShowPrizeModal(false);
                  onNavigate(3); // Return home
                }}
                className="w-full py-2.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black rounded-xl text-xs transition-colors shadow-md relative z-10"
                id="btn_prize_modal_close"
              >
                Super, bedankt!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
