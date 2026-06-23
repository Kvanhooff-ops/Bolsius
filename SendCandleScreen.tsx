import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Send, Sparkles, User, MessageSquareHeart, MessageCircle, Flame, Gift, Check } from 'lucide-react';

interface ChatThread {
  id: string;
  name: string;
  avatar?: string;
  color?: string;
}

interface SendCandleScreenProps {
  onNavigate: (screenId: number) => void;
  chatThreads: ChatThread[];
  onSendSuccess: (contactId: string, text: string, image?: string, candleTag?: boolean) => void;
}

export default function SendCandleScreen({ onNavigate, chatThreads, onSendSuccess }: SendCandleScreenProps) {
  // Load friends depending on who's in chatThreads (defaulting to Lotte as the active one)
  const [selectedContactId, setSelectedContactId] = useState<string>(() => {
    return chatThreads[0]?.id || 'lotte';
  });
  
  const [customMessage, setCustomMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [sendVia, setSendVia] = useState<'app' | 'whatsapp'>('app');

  // Premium Bolsius scented candle alternatives
  const candleVariants = [
    {
      id: 'vanilla',
      name: 'Romige Vanille 🍦',
      scent: 'Zachte & zoete Bourbon vanille geur',
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=200',
      color: '#F4E3C5',
      flameColor: 'from-amber-500 to-yellow-300'
    },
    {
      id: 'lavender',
      name: 'Lavendel Rust 💜',
      scent: 'Ontspannende wilde lavendel & kruiden',
      image: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=200',
      color: '#D4C5F4',
      flameColor: 'from-purple-500 to-indigo-300'
    },
    {
      id: 'serenity',
      name: 'Sweet Serenity 🌸',
      scent: 'Sfeervolle orchidee & warm sandelhout',
      image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&q=80&w=200',
      color: '#F4C5D4',
      flameColor: 'from-pink-500 to-rose-300'
    }
  ];

  const [selectedCandle, setSelectedCandle] = useState(candleVariants[0]);

  const presetMessages = [
    'Een warm lichtje voor jou vanavond! ✨',
    'Ik brand een kaarsje en denk aan je 💛',
    'Heel veel sfeer en warmte gewenst! 🌸',
    'Sterkte, ik ben er voor je 🕯️'
  ];

  // Set default message preview
  useEffect(() => {
    if (!customMessage) {
      setCustomMessage('Ik brand een virtueel kaarsje voor jou! 🕯️');
    }
  }, []);

  const handleSend = () => {
    setIsSending(true);
    
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      
      const textMessage = customMessage || `Ik brand een virtueel ${selectedCandle.name} kaarsje voor jou! 🕯️`;
      onSendSuccess(selectedContactId, textMessage, selectedCandle.image, true);

      // If sending via WhatsApp, let's also trigger a window redirect or show the link
      if (sendVia === 'whatsapp') {
        const url = `https://api.whatsapp.com/send?text=${encodeURIComponent('Hoi! 🕯️ Ik stuur je dit sfeervolle Bolsius CleanLight kaarsje (' + selectedCandle.name + '): ' + textMessage)}`;
        // Handled in completion screen link
      }
    }, 1500);
  };

  const selectedRecipientName = chatThreads.find(t => t.id === selectedContactId)?.name || 'Lotte';

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] justify-between relative select-none pb-20 text-[#6B1E1E]">
      
      {/* Header bar */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-[#F5EDE3]/90 backdrop-blur-md z-10 border-b border-[#6B1E1E]/5 shrink-0">
        <button 
          onClick={() => onNavigate(13)} // back to Messages List
          className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
          id="btn_send_candle_back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-sm text-[#6B1E1E]">Kaarsje Sturen</span>
        <div className="w-8 h-8 flex items-center justify-center">
          <MessageSquareHeart className="w-4 h-4 text-[#E8847A]" />
        </div>
      </div>

      <div className="flex-1 p-4 flex flex-col justify-start space-y-4 overflow-y-auto custom-scrollbar text-left">
        
        {/* Intro */}
        <div className="space-y-1.5 p-1 shrink-0">
          <h2 className="text-base font-black tracking-tight flex items-center gap-1.5 text-[#6B1E1E]">
            Stuur sfeer & warmte 🕯️
          </h2>
          <p className="text-[11px] text-[#6B1E1E]/70 font-semibold leading-normal">
            Laat anderen weten dat je aan ze denkt door ze een virtueel Bolsius CleanLight geurkaarsje cadeau te doen.
          </p>
        </div>

        {/* 1. Contact selection */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-black uppercase tracking-wider text-[#6B1E1E]/60 block pl-1">
            Kies een vriend(in):
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#6B1E1E]/50 pointer-events-none">
              <User className="w-4 h-4" />
            </span>
            <select
              value={selectedContactId}
              onChange={(e) => setSelectedContactId(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white text-xs text-[#6B1E1E] rounded-2xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] font-bold"
              id="select_contact_candle"
            >
              {chatThreads.map((thread) => (
                <option key={thread.id} value={thread.id}>
                  {thread.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 2. Choose Scent Candle Variant */}
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-wider text-[#6B1E1E]/60 block pl-1">
            Kies geurkaars variant:
          </label>
          <div className="grid grid-cols-2 gap-2" id="candle_variant_picker">
            {candleVariants.map((variant) => {
              const isChosen = selectedCandle.id === variant.id;
              return (
                <div
                  key={variant.id}
                  onClick={() => setSelectedCandle(variant)}
                  className={`p-2.5 rounded-2xl border cursor-pointer transition-all flex flex-col items-center text-center space-y-1 bg-white relative overflow-hidden ${
                    isChosen 
                      ? 'border-[#6B1E1E] ring-2 ring-[#6B1E1E]/10' 
                      : 'border-[#6B1E1E]/10 hover:border-[#6B1E1E]/30'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-[#6B1E1E]/10 bg-neutral-100 flex items-center justify-center shrink-0">
                    <img src={variant.image} alt={variant.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <span className="text-[11px] font-black text-[#6B1E1E] block truncate max-w-full">
                    {variant.name}
                  </span>
                  <span className="text-[8px] text-[#6B1E1E]/65 font-bold line-clamp-1 block leading-normal">
                    {variant.scent}
                  </span>
                  {isChosen && (
                    <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#6B1E1E] rounded-full flex items-center justify-center text-white scale-90">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Message field picker */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center pl-1">
            <label className="text-[10px] font-black uppercase tracking-wider text-[#6B1E1E]/60 block">
              Persoonlijk bericht:
            </label>
            <span className="text-[9px] font-bold text-[#E8847A] uppercase">
              {selectedCandle.name} geselecteerd
            </span>
          </div>
          <textarea
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder="Schrijf hier je sfeervolle wens..."
            className="w-full p-3 bg-white text-xs text-[#6B1E1E] placeholder-[#6B1E1E]/45 rounded-2xl border border-[#6B1E1E]/15 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E] h-18 font-semibold resize-none"
            id="textarea_custom_candle_message"
          />
        </div>

        {/* Presets suggestions */}
        <div className="space-y-1.5 bg-white/40 p-2.5 rounded-2xl border border-[#6B1E1E]/5">
          <span className="text-[9px] font-black uppercase tracking-wider text-[#6B1E1E]/60 pl-1">
            Kies een snelle suggestie:
          </span>
          <div className="grid grid-cols-2 gap-1.5" id="preset_messages_grid">
            {presetMessages.map((msg, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCustomMessage(msg)}
                className="text-left text-[10px] p-2 bg-white/70 hover:bg-white text-[#6B1E1E] font-extrabold rounded-xl border border-[#6B1E1E]/5 truncate transition-all active:scale-[0.98]"
                id={`preset_msg_btn_${index}`}
              >
                {msg}
              </button>
            ))}
          </div>
        </div>

        {/* WhatsApp or In-App Choice */}
        <div className="p-2.5 rounded-2xl border border-[#6B1E1E]/5 bg-[#EDE0D0]/30 space-y-1.5 shrink-0">
          <label className="text-[10px] font-black uppercase tracking-wider text-[#6B1E1E]/60 block pl-1">
            Verzendmethode:
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setSendVia('app')}
              className={`py-2 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all border flex items-center justify-center gap-1.5 focus:outline-none ${
                sendVia === 'app'
                  ? 'bg-[#6B1E1E] text-white border-[#6B1E1E] shadow-xs'
                  : 'bg-white text-[#6B1E1E] border-[#6B1E1E]/15 hover:bg-[#EDE0D0]/30'
              }`}
              id="btn_sendvia_app"
            >
              🕯️ Bolsius Chat
            </button>
            <button
              type="button"
              onClick={() => setSendVia('whatsapp')}
              className={`py-2 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all border flex items-center justify-center gap-1.5 focus:outline-none ${
                sendVia === 'whatsapp'
                  ? 'bg-[#25D366] text-white border-[#128C7E] shadow-xs'
                  : 'bg-white text-[#6B1E1E] border-[#6B1E1E]/15 hover:bg-[#EDE0D0]/30'
              }`}
              id="btn_sendvia_whatsapp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" /> WhatsApp
            </button>
          </div>
        </div>

        {/* Trigger Button */}
        <button
          onClick={handleSend}
          disabled={isSending}
          className="w-full py-3 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-1.5 shadow-lg active:scale-[0.98] transition-all disabled:opacity-50 shrink-0 mt-2 cursor-pointer"
          id="btn_send_candle_trigger"
        >
          <Send className={`w-4 h-4 ${isSending ? 'animate-bounce' : ''}`} />
          {isSending ? 'Bezig met branden...' : `Stuur ${selectedCandle.name}`}
        </button>

      </div>

      {/* Burning candle success animation overlay */}
      <AnimatePresence>
        {sentSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#6B1E1E] text-[#F5EDE3] flex flex-col items-center justify-center p-6 text-center z-50 select-none pb-20"
            id="candle_sent_animation_view"
          >
            {/* Scent Variant Label and Scented Photo Container */}
            <div className="relative w-28 h-60 flex flex-col items-center justify-end mb-4 animate-pulse">
              
              {/* Product Scent Tag */}
              <div className="absolute top-[-24px] bg-[#EDE0D0]/20 border border-white/20 px-2 py-0.5 rounded-full text-[8.5px] font-black uppercase tracking-widest text-[#E8847A]">
                {selectedCandle.name}
              </div>

              {/* Flame spark flicker glow */}
              <div className="absolute top-2.5 w-10 h-10 bg-gradient-to-t from-red-600 to-amber-200 rounded-full filter blur-md animate-ping opacity-60" />
              <div className={`absolute top-4 w-7 h-10 bg-gradient-to-t ${selectedCandle.flameColor} rounded-full filter blur-xs animate-pulse opacity-90`} />
              
              {/* Wick */}
              <div className="w-1 h-3.5 bg-neutral-900 rounded-sm mb-[-2px] relative z-10" />

              {/* Scented candle product mockup body */}
              <div className="w-16 h-36 bg-gradient-to-b from-white/90 via-white/40 to-black/35 rounded-t-xl rounded-b-md shadow-2xl relative overflow-hidden flex flex-col justify-between p-2 border border-white/20">
                
                {/* Variant Color Liquid/Wax visual layer */}
                <div 
                  className="absolute bottom-0 left-0 right-0 top-1/3 opacity-30 pointer-events-none transition-colors duration-500"
                  style={{ backgroundColor: selectedCandle.color }}
                />

                {/* Scent Card Visual inside */}
                <div className="w-12 h-12 rounded-full overflow-hidden mx-auto mt-4 border border-white/45 relative shadow-inner z-10 bg-neutral-100">
                  <img src={selectedCandle.image} alt="Scent look" className="w-full h-full object-cover" />
                </div>

                <div className="relative z-10 text-center mb-1">
                  <span className="text-[6.5px] tracking-widest text-white font-black block uppercase">BOLSIUS</span>
                  <span className="text-[5.5px] text-[#EDE0D0]/70 font-black tracking-wider block uppercase">CLEANLIGHT</span>
                </div>
              </div>
              
              {/* Particle sparks ring */}
              <div className="absolute top-[30px] w-48 h-48 bg-[#E8847A]/10 rounded-full filter blur-2xl pointer-events-none" />
            </div>

            <div className="space-y-3 px-2">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#E8847A] flex items-center justify-center gap-1">
                  <Sparkles className="w-4 h-4 text-[#F0A090] animate-spin" />
                  {sendVia === 'whatsapp' ? 'GEREED VOOR WHATSAPP! 💬' : 'KAARSJE BRANDT! 🕯️'}
                </span>
                <h3 className="text-base font-black text-white uppercase tracking-tight">
                  {sendVia === 'whatsapp' ? 'Stuur door via WhatsApp' : `Schoon brandend licht voor ${selectedRecipientName}!`}
                </h3>
                <p className="text-[11px] text-[#EDE0D0]/85 max-w-sm mt-1.5 font-bold leading-relaxed">
                  {sendVia === 'whatsapp' 
                    ? `Verstuur je sfeervolle CleanLight groet direct via WhatsApp naar ${selectedRecipientName}!`
                    : `"${customMessage}"`
                  }
                </p>
                {!sendVia || sendVia === 'app' ? (
                  <p className="text-[9.5px] text-[#E8847A] font-black uppercase tracking-wider mt-2 bg-white/10 py-1.5 px-3 rounded-full inline-block">
                    ✓ Toegevoegd aan je Bolsius chatgeschiedenis!
                  </p>
                ) : null}
              </div>

              {/* ACTION BUTTONS: Fulfills "ook een knop dat je het kan verzenden en dat ook ziet" */}
              <div className="pt-2 flex flex-col gap-2 w-full max-w-[260px] mx-auto">
                {sendVia === 'whatsapp' ? (
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent('Hoi ' + selectedRecipientName + '! 🕯️ Ik stuur je dit sfeervolle Bolsius CleanLight kaarsje (' + selectedCandle.name + '): ' + customMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full py-3 bg-[#25D366] hover:bg-[#128C7E] text-white text-[10.5px] font-black uppercase tracking-wider rounded-xl items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
                    id="link_whatsapp_share_action"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    Open & verstuur op WhatsApp
                  </a>
                ) : (
                  <button
                    onClick={() => {
                      setSentSuccess(false);
                      onNavigate(15); // Go directly to screen 15 (Chat Detail screen) for active thread!
                    }}
                    className="w-full py-3 bg-white hover:bg-[#EDE0D0] text-[#6B1E1E] text-[10.5px] font-black uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                    id="btn_view_sent_in_chat"
                  >
                    <MessageSquareHeart className="w-4 h-4 text-[#8B2020]" />
                    Bekijk direct in chat 💬
                  </button>
                )}

                <button
                  onClick={() => {
                    setSentSuccess(false);
                    onNavigate(13); // Back to inbox
                  }}
                  className="w-full py-2 bg-white/10 hover:bg-white/20 text-[#EDE0D0] text-[9.5px] font-black uppercase tracking-widest rounded-xl transition-all"
                  id="btn_back_to_inbox_success"
                >
                  Terug naar chatlijst Inbox
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
