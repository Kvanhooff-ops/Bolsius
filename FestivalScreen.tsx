import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, CheckCircle, Ticket, Gift, Stars, Compass, Film, Music2, Coins, ExternalLink } from 'lucide-react';

interface FestivalScreenProps {
  onNavigate: (screenId: number) => void;
  onClaimFestival?: (type: 'dierentuin' | 'festival' | 'bioscoop') => void;
  isFestivalClaimed?: boolean;
  userPoints: number;
  onChangePoints: (amount: number) => void;
}

export default function FestivalScreen({ onNavigate, onClaimFestival, isFestivalClaimed = false, userPoints, onChangePoints }: FestivalScreenProps) {
  // Derive active claimed type from props directly to allow a clean state (not active by default)
  const activeClaimedType = (() => {
    if (!isFestivalClaimed) return null;
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('dagje_weg_type');
      if (saved === 'dierentuin' || saved === 'festival' || saved === 'bioscoop') {
        return saved;
      }
    }
    return 'dierentuin';
  })();

  const [selectedType, setSelectedType] = useState<'dierentuin' | 'festival' | 'bioscoop'>('dierentuin');

  const options = {
    dierentuin: {
      id: 'dierentuin' as const,
      title: 'Dagje Dierentuin 🦁',
      sub: 'Zorgeloos de wildernis in',
      banner: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&q=80&w=400',
      tagline: 'Lekker op avontuur in de dierentuin met de hele groep!',
      icon: Compass,
      points: 220,
      rewards: [
        { title: '🎟️ INCLUSIEF: Entreeticket voor je dagje uit' },
        { title: '🍹 2x gratis frisdrank of warme chocomel' },
        { title: '🦁 Gratis exclusieve wild-safari plattegrond' },
        { title: '🛍️ Luxe Bolsius vilt-sfeertasje voor je souvenirs' }
      ]
    },
    festival: {
      id: 'festival' as const,
      title: 'Festival 🎪',
      sub: 'Festivalkeuze: Solar Weekend, Breda Live of andere unieke festivals',
      banner: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=400',
      tagline: 'Geldig voor festivals zoals Solar Weekend en Breda Live!',
      icon: Music2,
      points: 300,
      rewards: [
        { title: '🎟️ INCLUSIEF: Entreeticket voor jouw gekozen festival' },
        { title: '🤝 Geldig bij topfestivals waaronder Solar Weekend & Breda Live' },
        { title: '🍹 Gratis speciaal drankje of cocktail aan de Bolsius bar' },
        { title: '🎪 VIP relax-weide & backstage camping upgrade' },
        { title: '🕯️ Limited edition mini Bolsius sfeer-kaars' }
      ]
    },
    bioscoop: {
      id: 'bioscoop' as const,
      title: 'Bioscoopavond 🎬',
      sub: 'Samen wegdromen bij de film',
      banner: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=400',
      tagline: 'De perfecte filmavond met vriend(inn)en!',
      icon: Film,
      points: 180,
      rewards: [
        { title: '🎟️ INCLUSIEF: Entreeticket voor de bioscoopfilm naar keuze' },
        { title: '🍿 Gratis XXL Popcorn (klassiek of zoet/zout mix)' },
        { title: '🛋️ Kosteloze upgrade naar Luxe Loveseats' },
        { title: '🥶 Comfortabele Bolsius warmtedeken om lekker onder te kruipen' }
      ]
    }
  };

  const currentOption = options[selectedType];
  const isAnyVoucherClaimed = isFestivalClaimed || activeClaimedType !== null;

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] overflow-y-auto custom-scrollbar select-none pb-20 text-[#6B1E1E]">
      
      {/* Header Bar */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-[#F5EDE3]/90 backdrop-blur-md z-10 border-b border-[#6B1E1E]/5">
        <button 
          onClick={() => onNavigate(3)}
          className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
          id="btn_festival_back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-black text-sm text-[#6B1E1E] tracking-tight uppercase">Bolsius Deals</span>
        <div className="w-8 h-8 flex items-center justify-center">
          <Ticket className="w-4 h-4 text-[#E8847A]" />
        </div>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Dynamic Header Banner */}
        <div className="h-44 bg-neutral-300 w-full rounded-3xl relative overflow-hidden flex flex-col items-center justify-center shadow-md">
          <img
            src={currentOption.banner}
            alt={currentOption.title}
            className="w-full h-full object-cover brightness-65 transition-all duration-300 ease-in-out pointer-events-none"
            referrerPolicy="no-referrer"
          />
          
          <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#6B1E1E] text-white text-[9px] font-black uppercase tracking-wider rounded-lg shadow-sm">
            Exclusieve Deal
          </span>

          <div className="absolute inset-x-4 bottom-4 text-center">
            <span className="text-[10px] uppercase tracking-widest text-[#E8847A] font-black select-none">Bolsius Connection</span>
            <h3 className="text-lg font-black text-white drop-shadow-md">{currentOption.title}</h3>
            <span className="inline-block mt-1 text-[9px] font-bold bg-[#E8847A] text-white px-2 py-0.5 rounded-full shadow-sm">
              Inclusief Entree • {currentOption.points} punten
            </span>
          </div>
        </div>

        {/* Dynamic Loyalty Points Bar */}
        <div className="bg-[#FFF8EE] border border-[#6B1E1E]/15 rounded-2xl p-3 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <div className="bg-[#6B1E1E] p-1.5 rounded-lg text-amber-200">
              <Coins className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="text-[10px] text-[#6B1E1E]/50 font-black uppercase">Jouw Spaarsaldo</p>
              <h4 className="text-xs font-black">{userPoints} spaarpunten gespaard 🪙</h4>
            </div>
          </div>
          {userPoints >= currentOption.points ? (
            <span className="text-[9px] font-bold text-emerald-800 px-2.5 py-1 bg-emerald-100 rounded-lg flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Genoeg credits!
            </span>
          ) : (
            <span className="text-[9px] font-black text-amber-800 px-2.5 py-1 bg-amber-100 rounded-lg">
              Te weinig saldo (Nog {currentOption.points - userPoints} ptn)
            </span>
          )}
        </div>

        {/* Info Block */}
        <div className="space-y-1.5 p-1 text-center sm:text-left">
          <h2 className="text-md font-bold text-[#6B1E1E] leading-tight flex items-center justify-center sm:justify-start gap-1.5">
            <Stars className="w-4 h-4 text-[#E8847A]" />
            Activeer je gratis entree & extra's!
          </h2>
          <p className="text-xs text-[#6B1E1E]/80 leading-relaxed font-semibold">
            Spaar punten per dagje uit! Selecteer hieronder het gewenste uitje. Koppel en activeer met je spaarpunten om direct je gratis entree-ticket en unieke upgrades te ontgrendelen.
          </p>
        </div>

        {/* Always visible Outing Selector Tabs - requested so options are always browsable after claim */}
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(options) as Array<keyof typeof options>).map((key) => {
            const opt = options[key];
            const Icon = opt.icon;
            const isSelected = selectedType === key;
            const isBlocked = userPoints < opt.points;
            const isThisOneClaimed = activeClaimedType === key;

            return (
              <button
                key={key}
                onClick={() => setSelectedType(key)}
                className={`relative flex flex-col items-center justify-center p-2.5 rounded-2xl border-2 transition-all cursor-pointer focus:outline-none ${
                  isSelected
                    ? 'border-[#6B1E1E] bg-[#FFF8EE] shadow-sm transform scale-[1.02]'
                    : 'border-[#6B1E1E]/10 bg-white/40 hover:bg-white/70'
                }`}
                id={`select_outing_${key}`}
              >
                {/* Visual badge indicator on top if this specific option is claimed */}
                {isThisOneClaimed && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#E8847A] text-white p-0.5 rounded-full shadow-xs">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </span>
                )}

                <Icon className={`w-5 h-5 mb-1.5 transition-colors ${isSelected ? 'text-[#E8847A]' : 'text-[#6B1E1E]/60'}`} />
                <span className="text-[10px] font-black tracking-tight leading-none text-center block">
                  {key === 'dierentuin' ? 'Dierentuin' : key === 'festival' ? 'Festival' : 'Bioscoop'}
                </span>
                <span className={`text-[9px] font-black mt-1.5 px-1.5 py-0.5 rounded-full ${isThisOneClaimed ? 'text-white bg-[#E8847A]' : isBlocked ? 'text-[#E8847A] bg-[#6B1E1E]/5' : 'text-emerald-800 bg-emerald-55/70'}`}>
                  {isThisOneClaimed ? 'Actief' : `${opt.points} ptn`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Examples detail caption for specific types */}
        <div className="text-xs font-semibold px-2 py-1 bg-white/40 border border-[#6B1E1E]/5 rounded-xl italic">
          💡 {currentOption.tagline}
        </div>

        {/* Rewards list dynamically loads based on selectedType */}
        <div className="space-y-2.5 bg-white border border-[#6B1E1E]/15 rounded-2xl p-4 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8847A]/5 rounded-full blur-md pointer-events-none" />
          <span className="text-[10px] font-black text-[#6B1E1E]/50 uppercase tracking-wider block mb-1">
            Inbegrepen entree & upgrades voor {currentOption.points} punten:
          </span>
          
          <div className="space-y-2.5">
            {currentOption.rewards.map((reward, i) => (
              <div key={i} className="flex gap-2.5 items-start text-left">
                <CheckCircle className="w-4 h-4 text-[#E8847A] shrink-0 mt-0.5" />
                <p className="text-xs font-bold leading-normal">{reward.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive action CTA button & Earn points interactive box */}
        {(() => {
          // If this selected option has been claimed
          if (activeClaimedType === selectedType) {
            return (
              <div className="space-y-3">
                <button
                  disabled
                  className="w-full py-4 px-6 bg-[#EDE0D0] text-[#6B1E1E] border border-[#6B1E1E]/15 rounded-2xl font-black flex items-center justify-center gap-2 shadow-none cursor-not-allowed"
                  id="btn_festival_activated_status"
                >
                  <Gift className="w-4 h-4 text-[#E8847A]" />
                  Gefeliciteerd! Reeds geactiveerd ✅
                </button>
                <button
                  onClick={() => onNavigate(20)} // Send to Profile tab
                  className="w-full py-3 px-6 bg-white hover:bg-[#F5EDE3] text-[#6B1E1E] border border-[#6B1E1E]/15 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-sm transition-all text-xs cursor-pointer"
                >
                  Bekijk QR voucher op je profiel 🎟️
                </button>
              </div>
            );
          }

          // If another option is active
          if (activeClaimedType !== null) {
            return (
              <div className="bg-[#FFF8EE] border border-amber-200 rounded-2xl p-4 text-center space-y-2.5">
                <p className="text-xs font-bold leading-relaxed text-[#6B1E1E]/90">
                  Je hebt al een Bolsius Deal geactiveerd voor <b className="font-extrabold capitalize text-[#6B1E1E]">{activeClaimedType}</b>. Je kunt momenteel één deal tegelijk actief hebben.
                </p>
                <button
                  onClick={() => onNavigate(20)}
                  className="mx-auto py-2 px-4 bg-[#6B1E1E] text-white text-xs font-black rounded-xl hover:bg-[#8B2020] transition-colors cursor-pointer"
                >
                  Bekijk actieve deal op profiel 🎟y
                </button>
              </div>
            );
          }

          // Case: Nothing is claimed yet
          if (userPoints >= currentOption.points) {
            return (
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('dagje_weg_type', selectedType);
                  }
                  onChangePoints(-currentOption.points);
                  if (onClaimFestival) {
                    onClaimFestival(selectedType);
                  }
                  alert(`Gefeliciteerd! Je Bolsius Deals voucher met gratis entree is geactiveerd voor ${currentOption.title.split(' ')[1] || 'dit uitje'}! Er zijn ${currentOption.points} punten afgeschreven. Je vindt hem terug op je Profiel met een unieke QR-code.`);
                }}
                className="w-full py-4 px-6 bg-[#6B1E1E] hover:bg-[#8B2020] text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all focus:outline-none cursor-pointer"
                id="btn_festival_activate"
              >
                <Gift className="w-4 h-4 animate-pulse" />
                Inwisselen voor {currentOption.points} spaarpunten
              </button>
            );
          } else {
            return (
              <div className="space-y-3">
                <button
                  disabled
                  className="w-full py-4 px-6 bg-[#EDE0D0] text-[#6B1E1E]/40 border border-[#6B1E1E]/10 rounded-2xl font-bold flex items-center justify-center gap-2 cursor-not-allowed shadow-none"
                  id="btn_festival_activate_disabled"
                >
                  Nog {currentOption.points - userPoints} punten sparen... 🔒
                </button>
              </div>
            );
          }
        })()}

        {/* Point Earning / Purchase Callout (Always visible so they can buy now) */}
        <div className="bg-white/60 border border-[#6B1E1E]/10 rounded-2xl p-4 text-center space-y-3 shadow-xs">
          <span className="text-[10px] font-black uppercase text-[#E8847A] tracking-wider block">
            Extra spaarpunten nodig? ✨
          </span>
          <p className="text-xs text-[#6B1E1E]/80 font-bold leading-normal">
            Krijg direct spaarpunten door online een extra CleanLight kaars of navulling te kopen, of registreer je gekochte refills!
          </p>
          
          <div className="grid grid-cols-2 gap-2 pt-1">
            {/* Real link to buy via AH - satisfying user's specific purchase request */}
            <a
              href="https://www.ah.nl/producten/product/wi596532/bolsius-navulling-clean-light-zero"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 bg-[#6B1E1E] hover:bg-[#8B2020] text-white text-[10px] font-black rounded-xl transition-all shadow-sm flex items-center justify-center gap-1 cursor-pointer"
              id="link_buy_cleanlight"
            >
              Koop CleanLight
              <ExternalLink className="w-3 h-3" />
            </a>

            {/* Simulated instant points scanner for testing */}
            <button
              onClick={() => {
                onChangePoints(50);
                alert("Gefeliciteerd! Je hebt zojuist +50 spaarpunten verdiend door een CleanLight refill te registreren! 🕯️");
              }}
              className="py-2.5 px-3 bg-white hover:bg-neutral-50 text-[#6B1E1E] border border-[#6B1E1E]/15 text-[10px] font-black rounded-xl transition-all shadow-sm cursor-pointer"
            >
              Scan Refill (+50 ptn)
            </button>
          </div>
        </div>

        {/* Small detail tip at bottom */}
        <div className="text-center p-2">
          <p className="text-[10px] text-[#6B1E1E]/50 italic">
            * De punten worden automatisch van je Bolsius spaarsaldo afgewaardeerd. Je gratis entree e-ticket is direct zichtbaar op je profiel.
          </p>
        </div>

      </div>

    </div>
  );
}
