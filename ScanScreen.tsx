import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Zap, ZapOff, ArrowRight, Sparkles, Flame, Check, HelpCircle, Leaf, ShieldCheck, RefreshCw } from 'lucide-react';
import { ScreenId } from '../types';

interface ScanScreenProps {
  onNavigate: (screenId: ScreenId) => void;
  onScanComplete: () => void;
}

const BOLSIUS_PRODUCTS = [
  {
    id: 'sweet_serenity',
    name: 'CleanLight Refill Scented Serenity',
    tagline: 'Lavendel & Rustgevende Eucalyptus',
    shortDesc: 'Een verfijnde mix die helpt om de geest te kalmeren en een serene, harmonieuze rust te creëren na een drukke dag.',
    emoji: '🌿',
    themeColor: '#7A9A82',
    avatarBg: '#E8F5E9',
    burnTime: '20 Uur',
    topNotes: 'Frisse Eucalyptus & Italiaanse Bergamot',
    heartNotes: 'Franse Lavendelbloesem & Kamille',
    baseNotes: 'Rijk Sandelhout & Zachte Witte Musk',
    techSpecsList: [
      'Gemaakt met natuurlijke extracten en pure etherische oliën.',
      'Plantaardige veganistische wax-formule (100% palmvrij & paraffines)',
      'Schone verbranding: laat géén waxresten achter in je herbruikbare CleanLight glashouder.'
    ],
    recycleNotes: 'De transparante cup is gemaakt van 100% gerecycled PET en mag direct in het plastic afval (PMD) voor volledige recycling.'
  },
  {
    id: 'warm_wood',
    name: 'CleanLight Refill Cozy Warm Wood',
    tagline: 'Rijke Amber, Kaneel & Sandelhout',
    shortDesc: 'Breng warmte en diepe gezelligheid in huis met de nostalgische aroma\'s van geroosterde specerijen, amberhars en cederhout.',
    emoji: '🪵',
    themeColor: '#CD853F',
    avatarBg: '#FFF3E0',
    burnTime: '20 Uur',
    topNotes: 'Zinderende Kaneel & Geperste Sinaasappelschilletjes',
    heartNotes: 'Gouden Warme Amber & Kruidnagelextract',
    baseNotes: 'Rijk Cederhout, Patchouli & Zoete Vanille',
    techSpecsList: [
      'Warmte-geactiveerde geurverspreiding voor een constante, milde intensiteit.',
      'Plantaardige, biologisch afbreekbare wassoort.',
      'Rookvrije verbranding voor een zuivere luchtkwaliteit.'
    ],
    recycleNotes: 'Unieke cups die tot 90% minder plastic afval genereren dan traditionele metalen theelichthouders.'
  },
  {
    id: 'fresh_fig',
    name: 'CleanLight Refill Fresh Fig & Jasmine',
    tagline: 'Mediterrane Vijg, Jasmijn & Roos',
    shortDesc: 'Een prikkelende, bloemige geurbeleving die herinneringen oproept aan een zonnige ochtendwandeling door een weelderige Italiaanse boomgaard.',
    emoji: '🌸',
    themeColor: '#E8847A',
    avatarBg: '#FCE4EC',
    burnTime: '24 Uur',
    topNotes: 'Groene Vijgenbladeren & Sappige Honingpeer',
    heartNotes: 'Kamillebloesem, Nachtjasmijn & Damascener Roos',
    baseNotes: 'Warm Cederhout & Minerale Ambergris',
    techSpecsList: [
      'Allergeen-vrije en lab-gecertificeerde pure parfumcomposities.',
      'Gepatenteerde cup-vulling die zorgt voor een gelijke en veilige verbranding.',
      'Natuurlijke sfeer zonder belasting voor het binnenmilieu.'
    ],
    recycleNotes: 'Lichtgewicht, hittebestendige cup ontworpen om de ecologische CO2-voetafdruk tijdens transport te minimaliseren.'
  }
];

export default function ScanScreen({ onNavigate, onScanComplete }: ScanScreenProps) {
  const [flashOn, setFlashOn] = useState(false);
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'scanned'>('idle');
  const [scanningProgress, setScanningProgress] = useState(0);
  const [scanningText, setScanningText] = useState('Vinden van barcode...');
  const [activeTab, setActiveTab] = useState<'geur' | 'tech' | 'milieu'>('geur');
  const [showInfoPopup, setShowInfoPopup] = useState(false);

  const activeProduct = BOLSIUS_PRODUCTS[selectedProductIndex];

  // Simulates scanning steps
  useEffect(() => {
    let interval: any = null;
    if (scanState === 'scanning') {
      setScanningProgress(0);
      interval = setInterval(() => {
        setScanningProgress((prev) => {
          const next = prev + 10;
          if (next === 30) {
            setScanningText('Analyseren van geurprofiel...');
          } else if (next === 60) {
            setScanningText('Eigenschappen laden uit Bolsius Cloud...');
          } else if (next === 90) {
            setScanningText('Productomschrijving genereren...');
          }
          if (next >= 100) {
            clearInterval(interval);
            setScanState('scanned');
            setShowInfoPopup(true); // Open detailed information pop-up automatically!
            return 100;
          }
          return next;
        });
      }, 180);
    }
    return () => clearInterval(interval);
  }, [scanState]);

  const handleStartScan = () => {
    setScanState('scanning');
  };

  const handleCompleteScan = () => {
    onScanComplete();
  };

  return (
    <div className="h-full flex flex-col bg-[#121212] text-white relative select-none overflow-hidden">
      
      {/* Background/Viewfinder Simulator */}
      <div className="absolute inset-0 bg-radial-gradient from-[#E8847A]/15 via-neutral-950/95 to-neutral-950 flex flex-col items-center justify-center">
        {/* Simulating camera grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      </div>

      {/* Top Header Controls */}
      <div className="sticky top-0 p-4 flex items-center justify-between z-20 bg-gradient-to-b from-black/90 via-black/50 to-transparent">
        <button 
          onClick={() => onNavigate(3)} // Return to Dashboard
          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          id="btn_scan_back_home"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h2 className="text-xs font-black tracking-widest uppercase text-white/90">
          {scanState === 'scanned' ? 'Product Gescand!' : 'Scan je product'}
        </h2>

        {/* Flash Toggle Button */}
        <button 
          onClick={() => setFlashOn(!flashOn)}
          className={`p-1.5 rounded-full transition-colors ${flashOn ? 'bg-amber-400 text-black animate-pulse' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          id="btn_flash_toggle"
        >
          {flashOn ? <Zap className="w-5 h-5 fill-current" /> : <ZapOff className="w-5 h-5" />}
        </button>
      </div>

      {/* Viewfinder & Selection Panel (shown in idle or scanning states) */}
      {scanState !== 'scanned' && (
        <div className="flex-1 flex flex-col items-center justify-between p-6 z-10">
          
          {/* Top Instruction */}
          <div className="text-center space-y-1">
            <span className="text-[9px] font-extrabold text-[#E8847A] uppercase tracking-widest block">
              Bolsius Cleanlight Refill
            </span>
            <p className="text-xs text-white/70 font-semibold max-w-xs">
              Kies een Bolsius geurkaars en plaats deze in het scanveld om de volledige beschrijving en sfeergegevens te ontgrendelen.
            </p>
          </div>

          <div className="relative my-4">
            {/* Viewfinder grid corner boundaries */}
            <div className="w-56 h-56 border border-white/15 rounded-3xl flex items-center justify-center relative bg-black/30 backdrop-blur-xs">
              {/* Top-Left Corner */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#E8847A] rounded-tl-xl -mt-1 -ml-1 animate-pulse" />
              {/* Top-Right Corner */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#E8847A] rounded-tr-xl -mt-1 -mr-1 animate-pulse" />
              {/* Bottom-Left Corner */}
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#E8847A] rounded-bl-xl -mb-1 -ml-1 animate-pulse" />
              {/* Bottom-Right Corner */}
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#E8847A] rounded-br-xl -mb-1 -mr-1 animate-pulse" />

              {/* Glowing Laser scanning line */}
              {scanState === 'scanning' ? (
                <div className="absolute left-3 right-3 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent blur-xs rounded-full animate-bounce z-20" />
              ) : (
                <div className="absolute left-4 right-4 h-0.5 bg-[#E8847A]/40 rounded-full top-1/2" />
              )}

              {/* Candle Visualizer corresponding to selection */}
              <div className={`flex flex-col items-center justify-center transition-all duration-300 ${scanState === 'scanning' ? 'scale-95 opacity-50 blur-[1px]' : 'scale-100 opacity-90'}`}>
                {/* Simulated Candle Fire Flame */}
                <div className="w-5 h-7 bg-gradient-to-t from-red-500 via-amber-400 to-amber-100 rounded-full blur-[0.5px] animate-pulse relative">
                  <div className="absolute bottom-0.5 left-1.5 w-1.5 h-1.5 bg-neutral-800 rounded-full opacity-60" />
                </div>
                {/* Candle refill cup */}
                <div 
                  style={{ backgroundColor: activeProduct.themeColor }}
                  className="w-12 h-14 rounded-t-xs rounded-b-lg border border-white/20 shadow-inner mt-1 relative flex flex-col items-center justify-center text-center p-1"
                >
                  <span className="text-[14px] leading-none mb-0.5">{activeProduct.emoji}</span>
                  <span className="text-[6px] text-white font-bold uppercase tracking-widest leading-none">Bolsius</span>
                </div>
              </div>
            </div>

            {/* Custom sound effect simulation popup during scan */}
            {scanState === 'scanning' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 rounded-3xl p-4 text-center space-y-3 z-30">
                <RefreshCw className="w-8 h-8 text-[#E8847A] animate-spin mx-auto" />
                <div className="space-y-1">
                  <span className="text-[10px] font-black tracking-wider text-amber-400 uppercase">Bezig met scannen...</span>
                  <p className="text-[9px] text-white/80 font-medium leading-tight h-8 truncate">{scanningText}</p>
                </div>
                <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden mx-auto">
                  <div className="h-full bg-[#E8847A]" style={{ width: `${scanningProgress}%` }} />
                </div>
              </div>
            )}
          </div>

          {/* Candle Selector Bar */}
          <div className="w-full space-y-2 mb-2">
            <span className="text-[10px] font-black text-[#E8847A] uppercase tracking-wider block text-center">
              Aroma Selectie te scannen:
            </span>
            <div className="grid grid-cols-3 gap-2">
              {BOLSIUS_PRODUCTS.map((prod, idx) => {
                const isSelected = idx === selectedProductIndex;
                return (
                  <button
                    key={prod.id}
                    onClick={() => {
                      if (scanState === 'idle') setSelectedProductIndex(idx);
                    }}
                    disabled={scanState === 'scanning'}
                    className={`p-2 rounded-xl text-center border transition-all flex flex-col items-center justify-center gap-1 ${
                      isSelected 
                        ? 'bg-white/10 border-[#E8847A] text-white shadow-md' 
                        : 'bg-white/5 border-white/5 text-white/50 hover:bg-white/10'
                    }`}
                    id={`btn_scan_select_${prod.id}`}
                  >
                    <span className="text-lg">{prod.emoji}</span>
                    <span className="text-[8px] font-black leading-tight block truncate w-full">{prod.tagline.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Start Scan Button */}
          <div className="w-full pt-1">
            <button
              onClick={handleStartScan}
              disabled={scanState === 'scanning'}
              className="w-full py-3.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 shadow-lg hover:shadow-[#6B1E1E]/20 transition-all active:scale-[0.98] disabled:opacity-50"
              id="btn_scan_start"
            >
              <Flame className="w-4 h-4 text-[#E8847A] animate-pulse" />
              Scan "{activeProduct.tagline.split('&')[0]}"
            </button>
          </div>

        </div>
      )}

      {/* Redesigned Sliding Full-Screen product passport / description detail view */}
      <AnimatePresence>
        {scanState === 'scanned' && (
          <motion.div
            initial={{ y: 350, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 350, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            className="flex-1 bg-[#F5EDE3] text-[#6B1E1E] rounded-t-[36px] flex flex-col justify-between overflow-hidden shadow-2xl relative z-30 border-t-2 border-white"
          >
            {/* Upper decorative pullbar */}
            <div className="pt-3 pb-1 flex flex-col items-center shrink-0">
              <div className="w-12 h-1 bg-neutral-300 rounded-full mb-3" />
              <div className="inline-flex items-center gap-1 bg-[#E8847A]/15 text-[#8B2020] px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5" />
                Officieel Bolsius Geurpaspoort
              </div>
            </div>

            {/* Core Card with Icon, Name, and Badges */}
            <div className="px-5 py-2 flex items-center gap-3.5 border-b border-[#6B1E1E]/5 shrink-0">
              <div 
                style={{ backgroundColor: activeProduct.avatarBg }} 
                className="w-16 h-16 rounded-2xl flex items-center justify-center border-2 border-[#6B1E1E]/10 shrink-0 shadow-inner relative overflow-hidden"
              >
                <span className="text-3xl select-none">{activeProduct.emoji}</span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-black text-sm text-[#6B1E1E] leading-tight">
                  {activeProduct.name}
                </h3>
                <p className="text-[10px] font-extrabold text-[#E8847A] uppercase tracking-wider mt-0.5">
                  {activeProduct.tagline}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[8px] font-black bg-[#E8847A] text-white px-1.5 py-0.2 rounded-sm uppercase tracking-wide">
                    {activeProduct.burnTime}
                  </span>
                  <span className="text-[8px] font-bold text-[#6B1E1E]/60 flex items-center gap-0.5">
                    <Leaf className="w-2.5 h-2.5 text-[#7A9A82]" /> 100% Eco-Wax
                  </span>
                </div>
              </div>
            </div>

            {/* Description Paragraph Container */}
            <div className="px-5 py-2.5 bg-white/60 shrink-0">
              <p className="text-xs text-[#6B1E1E] font-semibold leading-relaxed">
                "{activeProduct.shortDesc}"
              </p>
            </div>

            {/* Interactive Material / Description tabs section */}
            <div className="flex-1 overflow-y-auto px-5 py-3 custom-scrollbar space-y-4">
              
              {/* Tab Selector Buttons */}
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#EDE0D0]/50 rounded-xl">
                {(['geur', 'tech', 'milieu'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-1.5 text-[10px] font-black uppercase tracking-wide rounded-lg transition-all focus:outline-none ${
                      activeTab === tab 
                        ? 'bg-white text-[#6B1E1E] shadow-xs' 
                        : 'text-[#6B1E1E]/50 hover:text-[#6B1E1E]'
                    }`}
                    id={`btn_tab_desc_${tab}`}
                  >
                    {tab === 'geur' ? '👃 Geur' : tab === 'tech' ? 'ℹ️ Details' : '♻️ Groen'}
                  </button>
                ))}
              </div>

              {/* Dynamic Tab Contents showing candle data */}
              <AnimatePresence mode="wait">
                {activeTab === 'geur' && (
                  <motion.div
                    key="geur_tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-3 bg-white/40 p-3.5 rounded-2xl border border-[#6B1E1E]/5"
                  >
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#6B1E1E]/60 border-b border-[#6B1E1E]/5 pb-1">
                      Aroma Compositie & Lagen
                    </h4>

                    {/* Olfactive Pyramid Display */}
                    <div className="space-y-2.5 pt-1">
                      <div className="flex items-start gap-2.5">
                        <span className="text-[9px] font-black bg-[#E8847A]/20 text-[#8B2020] px-1.5 py-0.5 rounded-sm shrink-0 w-12 text-center uppercase tracking-wider">Top</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#6B1E1E] leading-tight">{activeProduct.topNotes}</p>
                          <span className="text-[8px] text-[#6B1E1E]/50 block">De eerste indruk, direct waarneembaar na aansteken.</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 border-t border-[#6B1E1E]/5 pt-2.5">
                        <span className="text-[9px] font-black bg-amber-400/20 text-amber-800 px-1.5 py-0.5 rounded-sm shrink-0 w-12 text-center uppercase tracking-wider">Hart</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#6B1E1E] leading-tight">{activeProduct.heartNotes}</p>
                          <span className="text-[8px] text-[#6B1E1E]/50 block">De ziel van de kaars, verspreidt zich stabiel in de kamer.</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 border-t border-[#6B1E1E]/5 pt-2.5">
                        <span className="text-[9px] font-black bg-neutral-300/40 text-neutral-800 px-1.5 py-0.5 rounded-sm shrink-0 w-12 text-center uppercase tracking-wider">Basis</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#6B1E1E] leading-tight">{activeProduct.baseNotes}</p>
                          <span className="text-[8px] text-[#6B1E1E]/50 block">De warme dragende geurnoot die nog lang na het doven herinnerbaar is.</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'tech' && (
                  <motion.div
                    key="tech_tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-3 bg-white/40 p-3.5 rounded-2xl border border-[#6B1E1E]/5 text-xs text-[#6B1E1E]/80 font-semibold"
                  >
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#6B1E1E]/60 border-b border-[#6B1E1E]/5 pb-1">
                      Kwaliteit & Brandgedrag
                    </h4>
                    <ul className="space-y-2 pt-1">
                      {activeProduct.techSpecsList.map((item, idx) => (
                        <li key={idx} className="flex gap-2">
                          <Check className="w-4 h-4 text-[#7A9A82] shrink-0 mt-0.5" />
                          <span className="leading-tight">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {activeTab === 'milieu' && (
                  <motion.div
                    key="milieu_tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-3 bg-white/40 p-3.5 rounded-2xl border border-[#6B1E1E]/5 text-xs text-[#6B1E1E]/80"
                  >
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#6B1E1E]/60 border-b border-[#6B1E1E]/5 pb-1">
                      Duurzaamheid & Recycling
                    </h4>
                    <p className="font-semibold leading-relaxed">
                      {activeProduct.recycleNotes}
                    </p>
                    
                    {/* Visual Recyclable Seal badge */}
                    <div className="flex items-center gap-2.5 p-2 bg-[#7A9A82]/10 rounded-xl mt-1 text-[#7A9A82]">
                      <Leaf className="w-5 h-5 flex-shrink-0" />
                      <div>
                        <span className="text-[9px] font-extrabold uppercase tracking-wider block">Bolsius Groen Garantie</span>
                        <p className="text-[8px] font-bold opacity-80 leading-snug">
                          Palmolievrij en samengesteld met respect voor mens, dier en planeet.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom persistent Actions panel */}
            <div className="p-4 bg-white/80 border-t border-[#6B1E1E]/5 flex flex-col gap-2 shrink-0">
              
              <div className="flex items-center justify-between text-[10px] font-black pb-1">
                <span className="text-[#6B1E1E]/60 text-left">Nieuw spaartegoed verdiend</span>
                <span className="text-[#8B2020] uppercase font-black tracking-wider">+10 Uren & +50 pnt</span>
              </div>

              <div className="flex gap-2">
                {/* Back / scan another */}
                <button
                  onClick={() => setScanState('idle')}
                  className="px-4 py-3 bg-[#EDE0D0]/50 hover:bg-[#EDE0D0]/80 text-[#6B1E1E] font-bold text-xs uppercase tracking-wider rounded-xl border border-[#6B1E1E]/15"
                  id="btn_scan_another"
                >
                  Opnieuw
                </button>

                {/* Primary Reward / Complete action */}
                <button
                  onClick={handleCompleteScan}
                  className="flex-1 py-3.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow-md"
                  id="btn_scan_add_profile_new"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Voeg toe aan spaarpas
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Layout spacer */}
            <div className="h-6 shrink-0 bg-white/80" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sfeervolle Candle Information Pop-up Modal */}
      <AnimatePresence>
        {showInfoPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-5 z-50 text-left"
            id="candle_info_popup_overlay"
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="bg-[#F5EDE3] text-[#6B1E1E] w-full max-w-sm rounded-[32px] p-6 shadow-2xl relative border-t-4 border-[#6B1E1E] space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header inside pop-up */}
              <div className="flex justify-between items-start border-b border-[#6B1E1E]/10 pb-2">
                <div>
                  <span className="text-[10px] font-black uppercase text-[#E8847A] tracking-widest block">
                    Bolsius CleanLight Refill
                  </span>
                  <h4 className="text-md font-extrabold leading-tight">
                    {activeProduct.name}
                  </h4>
                </div>
                <span className="text-3xl select-none bg-[#EDE0D0] p-1.5 rounded-xl">{activeProduct.emoji}</span>
              </div>

              {/* Scent story and specs description bullet points */}
              <div className="space-y-3">
                <blockquote className="italic border-l-2 border-[#E8847A] pl-3 text-xs leading-relaxed text-[#6B1E1E]/80 font-semibold bg-white/40 py-1.5 rounded-r-xl">
                  "{activeProduct.shortDesc}"
                </blockquote>

                {/* Scent & Burn profile specs details */}
                <div className="space-y-2 text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#E8847A]" />
                    <span><b>Geursfeer:</b> {activeProduct.tagline}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#7A9A82]" />
                    <span><b>Brandtijd:</b> {activeProduct.burnTime} van constant genot</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span><b>Samenstelling:</b> 100% Plantaardige Vegan Was (Eco-Wax)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#4285F4]" />
                    <span><b>Veiligheid:</b> Geen waxresten, vuurbestendige cup</span>
                  </div>
                </div>

                {/* Helpful Candle tip */}
                <div className="p-3 bg-[#E8847A]/10 border border-[#E8847A]/20 rounded-2xl text-[10px] space-y-1">
                  <span className="font-extrabold text-[#8B2020] uppercase tracking-wider block">🕯️ Handige Bolsius Sfeertip:</span>
                  <p className="font-semibold leading-relaxed text-[#6B1E1E]/80 text-left">
                    Plaats de refill stevig rechtop in je CleanLight glashouder. Laat de vlam branden totdat de toplaag wax volledig gesmolten is voor een perfecte geurverspreiding en de langste levensduur.
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-2 flex gap-2">
                <button
                  onClick={() => setShowInfoPopup(false)}
                  className="w-full py-3.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-xl text-center shadow-md transition-all active:scale-95"
                  id="btn_close_candle_info_popup"
                >
                  Indrukwekkend, Sluit info
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
