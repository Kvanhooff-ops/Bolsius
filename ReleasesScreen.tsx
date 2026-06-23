import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Flame, Sparkles, Heart, Info, Check, ShoppingBag } from 'lucide-react';

interface ReleasesScreenProps {
  onNavigate: (screenId: number) => void;
}

interface Product {
  id: string;
  name: string;
  desc: string;
  scent: string;
  hours: number;
  image: string;
  isFav?: boolean;
}

export default function ReleasesScreen({ onNavigate }: ReleasesScreenProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const products: Product[] = [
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

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] overflow-y-auto custom-scrollbar select-none pb-20">
      
      {/* Search Header */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-[#F5EDE3]/90 backdrop-blur-md z-10 border-b border-[#6B1E1E]/5">
        <button 
          onClick={() => onNavigate(3)}
          className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
          id="btn_releases_back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-sm text-[#6B1E1E]">Nieuwe Releases</span>
        <div className="w-8 h-8 flex items-center justify-center">
          <Flame className="w-4 h-4 text-[#E8847A]" />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Banner */}
        <div className="bg-[#6B1E1E] text-[#F5EDE3] p-4 rounded-3xl flex items-center justify-between relative overflow-hidden shadow-md">
          <div className="space-y-1 relative z-10">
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
          {products.map((product) => {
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
                    className="absolute top-2 right-2 p-1.5 bg-white/80 hover:bg-white text-[#6B1E1E] rounded-full shadow-xs transition-colors"
                    id={`fav_btn_${product.id}`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#E8847A] text-[#E8847A]' : 'text-[#6B1E1E]'}`} />
                  </button>
                </div>

                {/* Info Text details */}
                <div className="p-3 flex-1 flex flex-col justify-between">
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
                    className="w-full mt-3 py-1.5 px-2 bg-[#6B1E1E] hover:bg-[#8B2020] text-white text-[9px] font-bold rounded-lg flex items-center justify-center gap-1 transition-colors"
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
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F5EDE3] w-full rounded-t-[32px] p-6 text-[#6B1E1E] space-y-4 max-h-[85%] overflow-y-auto shadow-2xl border-t-2 border-[#E8847A]"
            >
              <div className="w-12 h-1 bg-[#6B1E1E]/20 rounded-full mx-auto" />
              
              <div className="flex gap-4 items-start pt-2">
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

              <div className="space-y-2">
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
                  className="flex-1 py-3 bg-[#6B1E1E] text-white hover:bg-[#8B2020] text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-md"
                  id="modal_favorites_add_btn"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Toevoegen aan profiel
                </button>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-3 bg-white border border-[#6B1E1E]/15 hover:bg-[#EDE0D0]/10 text-xs font-bold rounded-xl transition-colors"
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
