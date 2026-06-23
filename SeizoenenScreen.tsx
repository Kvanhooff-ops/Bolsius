import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Flame, Eye, Sparkles, Heart, Info, ShoppingBag } from 'lucide-react';

interface SeizoenenScreenProps {
  onNavigate: (screenId: number) => void;
}

interface Candle {
  id: string;
  name: string;
  scent: string;
  desc: string;
  hours: number;
}

interface Product {
  id: string;
  name: string;
  desc: string;
  scent: string;
  hours: number;
  image: string;
}

export default function SeizoenenScreen({ onNavigate }: SeizoenenScreenProps) {
  // Toggle between 'seizoenen' and 'releases'
  const [activeTab, setActiveTab] = useState<'seizoenen' | 'releases'>('seizoenen');

  // "Seizoenen" State
  const [activeSeason, setActiveSeason] = useState<'lente' | 'zomer' | 'herfst' | 'winter'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('current_active_season');
      if (saved === 'spring') return 'lente';
      if (saved === 'summer') return 'zomer';
      if (saved === 'autumn') return 'herfst';
      if (saved === 'winter') return 'winter';
    }
    return 'lente';
  });

  const handleSeasonSelect = (seasonId: 'lente' | 'zomer' | 'herfst' | 'winter') => {
    setActiveSeason(seasonId);
    if (typeof window !== 'undefined') {
      const mapped = seasonId === 'lente' ? 'spring' : seasonId === 'zomer' ? 'summer' : seasonId === 'herfst' ? 'autumn' : 'winter';
      localStorage.setItem('current_active_season', mapped);
    }
  };

  const seasonsList = [
    { id: 'lente', label: 'Lente 🌸' },
    { id: 'zomer', label: 'Zomer ☀️' },
    { id: 'herfst', label: 'Herfst 🍂' },
    { id: 'winter', label: 'Winter ❄️' },
  ] as const;

  const seasonalCandles: Record<string, Candle[]> = {
    lente: [
      { id: 'c_l1', name: 'Fresh Bloom CleanLight', scent: 'Wilde Rozen & Jasmijn', desc: 'Een weelderige bloemengeur met een vleugje dauwdruppels.', hours: 35 },
      { id: 'c_l2', name: 'Mint Meadow CleanLight', scent: 'Lavendel & Mint', desc: 'Verkwikkende pepermunt met rustgevende lavendelolie.', hours: 40 },
    ],
    zomer: [
      { id: 'c_z1', name: 'Tropical Sands CleanLight', scent: 'Aloë Vera & Kokoswater', desc: 'Zachte, frisse geur van zonnige stranden en kokosnoot.', hours: 40 },
      { id: 'c_z2', name: 'Citrus Splash CleanLight', scent: 'Citroengras & Basilicum', desc: 'Zomerse energieboost met knisperend zure geurnoten.', hours: 30 },
    ],
    herfst: [
      { id: 'c_h1', name: 'Autumn Spice CleanLight', scent: 'Kaneel & Amber', desc: 'Huiselijke, kruidige tonen die warmte brengen.', hours: 45 },
      { id: 'c_h2', name: 'Chai Spiced CleanLight', scent: 'Zwarte Thee & Kardemom', desc: 'Gezellige geur geïnspireerd op een warme chai latte.', hours: 40 },
    ],
    winter: [
      { id: 'c_w1', name: 'Winter Woods CleanLight', scent: 'Dennennaalden & Eucalyptus', desc: 'Frisse, harsige geur van een besneeuwd winterbos.', hours: 50 },
      { id: 'c_w2', name: 'Warm Cozy Fire CleanLight', scent: 'Houtvuur & Geroosterde Marshmallows', desc: 'Geborgenheid en sfeer met rokerige vanillegeuren.', hours: 45 },
    ],
  };

  // "Releases" State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const releasesProducts: Product[] = [
    {
      id: 'p1',
      name: 'CleanLight Lavendel Comfort',
      desc: 'Ontspannende, natuurlijke lavendelolie, kamille en frisse biologische munt.',
      scent: 'Lavendel & Mint 🌿',
      hours: 40,
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'p2',
      name: 'CleanLight Herfst Kaneel',
      desc: 'Warme, kruidige Ceylon kaneel gecombineerd met frisse geperste sinaasappel.',
      scent: 'Kaneel & Sinaasappel 🪵',
      hours: 40,
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'p3',
      name: 'CleanLight Wilde Bosbessen',
      desc: 'Wilde bosvruchten handgeplukt en vermengd met sfeervolle dennennaalden.',
      scent: 'Bosbessen & Dennen 🍂',
      hours: 50,
      image: 'https://images.unsplash.com/photo-1608170825938-a8ea0305d46c?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 'p4',
      name: 'CleanLight Romige Vanille',
      desc: 'Rijke, romige Madagascar vanille essence verrijkt met zacht eikenhout.',
      scent: 'Warme Vanille 🍦',
      hours: 45,
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=400',
    }
  ];

  const toggleFavorite = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const getScentGradient = (season: string) => {
    switch (season) {
      case 'lente': return 'from-[#EDE0D0]/40 to-[#F0A090]/20';
      case 'zomer': return 'from-[#EDE0D0]/40 to-[#E8847A]/20';
      case 'herfst': return 'from-[#EDE0D0]/50 to-[#6B1E1E]/10';
      case 'winter': return 'from-[#EDE0D0]/40 to-[#6B1E1E]/20';
      default: return 'from-[#EDE0D0] to-[#F5EDE3]';
    }
  };

  const getScentEmoji = (season: string) => {
    switch (season) {
      case 'lente': return '🌸';
      case 'zomer': return '☀️';
      case 'herfst': return '🍂';
      case 'winter': return '❄️';
      default: return '🕯️';
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] overflow-y-auto custom-scrollbar select-none pb-20">
      
      {/* Header bar */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-[#F5EDE3]/90 backdrop-blur-md z-10 border-b border-[#6B1E1E]/5">
        <button 
          onClick={() => onNavigate(3)}
          className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
          id="btn_seizoenen_back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-sm text-[#6B1E1E]">Seizoenen & Releases</span>
        <div className="w-8 h-8 flex items-center justify-center">
          <Flame className="w-4 h-4 text-[#E8847A] animate-pulse" />
        </div>
      </div>

      {/* Modern sliding segmented control bar */}
      <div className="px-4 pt-4">
        <div className="bg-[#EDE0D0] p-1 rounded-2xl flex relative">
          <button
            onClick={() => setActiveTab('seizoenen')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black transition-all relative z-10 focus:outline-none ${
              activeTab === 'seizoenen' ? 'text-[#6B1E1E]' : 'text-[#6B1E1E]/60'
            }`}
          >
            Seizoenen overzicht
          </button>
          <button
            onClick={() => setActiveTab('releases')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black transition-all relative z-10 focus:outline-none ${
              activeTab === 'releases' ? 'text-[#6B1E1E]' : 'text-[#6B1E1E]/60'
            }`}
          >
            Nieuwe Releases 🔥
          </button>
          
          {/* Active Tab Background indicator slider */}
          <motion.div
            className="absolute top-1 bottom-1 left-1 bg-white rounded-xl shadow-sm border border-[#6B1E1E]/5"
            layoutId="activeTabBackground"
            animate={{
              x: activeTab === 'seizoenen' ? '0%' : '100%',
              width: 'calc(50% - 4px)'
            }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          />
        </div>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Render Tab Content */}
        {activeTab === 'seizoenen' ? (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-black tracking-tight text-[#6B1E1E]">
                Kaarsen per seizoen
              </h2>
              <p className="text-xs text-[#6B1E1E]/70 font-bold leading-normal">
                Kies jouw sfeer op basis van het jaargetijde.
              </p>
            </div>

            {/* Horizontal Navigation tabs inside */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 clip-x scrollbar-none select-none">
              {seasonsList.map((season) => {
                const isActive = activeSeason === season.id;
                return (
                  <button
                    key={season.id}
                    onClick={() => handleSeasonSelect(season.id)}
                    className={`py-2.5 px-4 rounded-xl text-xs font-extrabold transition-all duration-200 shrink-0 flex items-center gap-1 focus:outline-none ${
                      isActive 
                        ? 'bg-[#6B1E1E] text-white shadow-md scale-102 font-black' 
                        : 'bg-white text-[#6B1E1E]/70 hover:bg-[#EDE0D0]/45 border border-[#6B1E1E]/5'
                    }`}
                    id={`season_tab_${season.id}`}
                  >
                    <span>{season.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Display listing of filtered candles in active season */}
            <div className="space-y-3 pt-2">
              <span className="text-[10px] font-bold text-[#6B1E1E]/50 uppercase tracking-widest pl-1">
                Geselecteerd aanbod • {activeSeason.toUpperCase()}
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSeason}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  {seasonalCandles[activeSeason]?.map((candle) => (
                    <div
                      key={candle.id}
                      className={`p-4 rounded-2xl bg-gradient-to-br ${getScentGradient(activeSeason)} border border-[#6B1E1E]/15 flex flex-col justify-between relative overflow-hidden text-[#6B1E1E]`}
                      id={`candle_season_card_${candle.id}`}
                    >
                      <div className="space-y-1.5 z-10">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-black truncate">{candle.name}</h3>
                          <span className="text-xs">{getScentEmoji(activeSeason)}</span>
                        </div>
                        
                        {/* Scent Tag Badge info details */}
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white/70 rounded-full border border-[#6B1E1E]/5 text-[9px] font-black tracking-wider uppercase">
                          {candle.scent}
                        </div>

                        <p className="text-[11px] font-medium leading-relaxed opacity-85 pt-1">
                          {candle.desc}
                        </p>
                      </div>

                      <div className="mt-3.5 pt-2.5 border-t border-[#6B1E1E]/5 flex items-center justify-between z-10 text-[10px] font-extrabold">
                        <span>🔥 Verwachte Brandduur: {candle.hours}u</span>
                        <button 
                          onClick={() => alert(`Details geopend voor ${candle.name}. Geurprofiel ${candle.scent} brandt optimaal in de CleanLight houder.`)}
                          className="text-[#6B1E1E] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Bekijk
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            
            {/* Releases Header Banner */}
            <div className="bg-[#6B1E1E] text-[#F5EDE3] p-4 rounded-3xl flex items-center justify-between relative overflow-hidden shadow-md">
              <div className="space-y-1 relative z-10 text-left">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#8B2020] rounded-full text-[9px] font-black uppercase tracking-wider text-[#E8847A]">
                  <Sparkles className="w-2.5 h-2.5" />
                  Exclusieve primeur
                </div>
                <h2 className="text-sm font-black text-white">Nieuwe releases 🔥</h2>
                <p className="text-[10px] text-white/70 max-w-[180px] font-medium leading-tight">
                  Ontdek de gloednieuwe navullingen voor jouw Bolsius CleanLight houder.
                </p>
              </div>
              <Flame className="absolute -right-4 -bottom-4 w-24 h-24 text-[#8B2020]/40 rotate-12" />
            </div>

            {/* 2-Column Product Grid */}
            <div className="grid grid-cols-2 gap-3.5" id="releases_product_grid">
              {releasesProducts.map((product) => {
                const isFav = favorites.includes(product.id);
                return (
                  <motion.div
                    key={product.id}
                    whileHover={{ y: -3 }}
                    onClick={() => setSelectedProduct(product)}
                    className="bg-white rounded-2xl border border-[#6B1E1E]/10 overflow-hidden shadow-xs cursor-pointer flex flex-col text-[#6B1E1E]"
                    id={`product_card_${product.id}`}
                  >
                    {/* Photo frame with Favorite indicator */}
                    <div className="aspect-square w-full bg-[#EDE0D0]/30 relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Badge */}
                      <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-[#E8847A] text-white text-[8px] font-extrabold rounded-md shadow-xs uppercase tracking-wide">
                        Nieuw
                      </span>

                      <button
                        onClick={(e) => toggleFavorite(product.id, e)}
                        className="absolute top-2 right-2 p-1.5 bg-white/85 hover:bg-white text-[#6B1E1E] rounded-full shadow-xs transition-colors cursor-pointer"
                        id={`fav_btn_${product.id}`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#E8847A] text-[#E8847A]' : 'text-[#6B1E1E]'}`} />
                      </button>
                    </div>

                    {/* Info Text details */}
                    <div className="p-3 flex-1 flex flex-col justify-between text-left">
                      <div>
                        <h3 className="text-xs font-extrabold truncate leading-tight">
                          {product.name}
                        </h3>
                        <p className="text-[8px] font-black text-[#E8847A] uppercase tracking-wider mt-0.5">
                          {product.scent}
                        </p>
                        <p className="text-[10px] text-[#6B1E1E]/70 line-clamp-2 mt-1 font-medium leading-tight">
                          {product.desc}
                        </p>
                      </div>

                      {/* CTA button inside */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                        className="w-full mt-3 py-1.5 px-2 bg-[#6B1E1E] hover:bg-[#8B2020] text-white text-[9px] font-bold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        id={`btn_bekijk_${product.id}`}
                      >
                        <Info className="w-3 h-3" />
                        Bekijk product
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* Product Detail Modal Dialog Overlay popup selection */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#6B1E1E]/70 flex items-end justify-center z-50 p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              exit={{ y: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F5EDE3] w-full rounded-t-[32px] p-6 text-[#6B1E1E] space-y-4 max-h-[85%] overflow-y-auto shadow-2xl border-t-2 border-[#E8847A]"
            >
              <div className="w-12 h-1 bg-[#6B1E1E]/20 rounded-full mx-auto" />
              
              <div className="flex gap-4 items-start pt-2 text-left">
                <div className="w-20 h-20 bg-[#EDE0D0] rounded-xl overflow-hidden shrink-0 shadow-sm">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1 flex-1">
                  <h3 className="text-md font-extrabold leading-tight">{selectedProduct.name}</h3>
                  <span className="px-2 py-0.5 bg-[#E8847A]/15 text-[#6B1E1E] rounded-md text-[8px] font-black uppercase tracking-wider inline-block">
                    {selectedProduct.scent}
                  </span>
                  <div className="text-[10px] text-[#6B1E1E]/80 font-bold flex items-center gap-1 mt-0.5">
                    <span>🔥 Branduren: {selectedProduct.hours}u</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-left">
                <h4 className="text-xs font-black uppercase tracking-wider">Omschrijving</h4>
                <p className="text-xs text-[#6B1E1E]/80 font-medium leading-relaxed bg-white/40 p-3 rounded-xl border border-[#6B1E1E]/5">
                  {selectedProduct.desc}
                </p>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  onClick={() => {
                    alert(`${selectedProduct.name} toegevoegd aan je verlanglijst!`);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 py-3 bg-[#6B1E1E] text-white hover:bg-[#8B2020] text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-md cursor-pointer"
                  id="modal_favorites_add_btn"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Toevoegen aan profiel
                </button>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-3 bg-white border border-[#6B1E1E]/15 hover:bg-[#EDE0D0]/10 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Sluit
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
