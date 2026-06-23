import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Phone, Video, Send, Mic, Plus, Flame, Smile, Keyboard, Sparkles, X, Check, Eye, EyeOff } from 'lucide-react';
import { ChatThread, Message, ScreenId } from '../types';

interface ChatScreenProps {
  onNavigate: (screenId: ScreenId) => void;
  activeThread: ChatThread | null;
  onSendMessage: (threadId: string, text: string, image?: string, candleTag?: boolean) => void;
}

const CANDLE_VARIANTS = [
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

function getCandleByImage(imageSrc?: string) {
  if (!imageSrc) return CANDLE_VARIANTS[0];
  return CANDLE_VARIANTS.find(v => v.image === imageSrc) || CANDLE_VARIANTS[0];
}

export default function ChatScreen({ onNavigate, activeThread, onSendMessage }: ChatScreenProps) {
  const [typedMessage, setTypedMessage] = useState('');
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(true);
  const [isShiftActive, setIsShiftActive] = useState(false);
  const [layoutMode, setLayoutMode] = useState<'abc' | '123'>('abc');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when messages change or thread changes
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages]);

  if (!activeThread) {
    return (
      <div className="h-full bg-[#F5EDE3] flex items-center justify-center p-6 text-center text-[#6B1E1E]/50">
        <p className="text-sm font-bold">Selecteer een gesprek uit de lijst.</p>
      </div>
    );
  }

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!typedMessage.trim()) return;

    onSendMessage(activeThread.id, typedMessage.trim());
    setTypedMessage('');
  };

  const handleCandleGift = () => {
    // Select Lavender Rust as a standard decorative gift candle
    const defaultCandle = CANDLE_VARIANTS[1]; 
    onSendMessage(
      activeThread.id, 
      `Ik stuur je een sfeervol CleanLight geurkaarsje! 🕯️✨ (${defaultCandle.name})`, 
      defaultCandle.image, 
      true
    );
    alert('Bolsius kaars is virtueel cadeau gedaan in de chat!');
  };

  // Keyboard Rows definition
  const abcRow1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
  const abcRow2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
  const abcRow3 = ['⇧', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫'];

  const numRow1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  const numRow2 = ['-', '/', ':', ';', '(', ')', '€', '&', '@', '"'];
  const numRow3 = ['#+=', '.', ',', '?', '!', "'", '⌫'];

  const handleKeyPress = (key: string) => {
    if (key === '⌫') {
      setTypedMessage(prev => prev.slice(0, -1));
    } else if (key === '⇧') {
      setIsShiftActive(prev => !prev);
    } else if (key === '123') {
      setLayoutMode('123');
    } else if (key === 'ABC') {
      setLayoutMode('abc');
    } else if (key === '#+=') {
      // Just some extra symbols for simulated keyboard
      setTypedMessage(prev => prev + '@');
    } else {
      let char = key;
      if (layoutMode === 'abc') {
        char = isShiftActive ? key.toUpperCase() : key.toLowerCase();
      }
      setTypedMessage(prev => prev + char);
      
      // Auto reset shift unless caps locked
      if (isShiftActive) {
        setIsShiftActive(false);
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] select-none justify-between overflow-hidden">
      
      {/* Top Navigation Bar of Chat */}
      <div className="p-3 flex items-center justify-between bg-white border-b border-[#6B1E1E]/5 shadow-sm sticky top-0 z-10 shrink-0">
        <div className="flex items-center gap-2">
          
          {/* Back button */}
          <button 
            onClick={() => onNavigate(13)} // Back to Scherm 13: Berichten list
            className="p-1.5 rounded-full hover:bg-neutral-100 text-[#6B1E1E] transition-colors"
            id="btn_chat_detail_back"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* User Photo */}
          <div className="relative shrink-0">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-neutral-200 bg-neutral-200">
              {activeThread.avatar ? (
                <img 
                  src={activeThread.avatar} 
                  alt={activeThread.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div 
                  className="w-full h-full flex items-center justify-center text-xs font-black text-white" 
                  style={{ backgroundColor: activeThread.color }}
                >
                  {activeThread.name.substring(0, 2)}
                </div>
              )}
            </div>
            {/* Active Green status beacon */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
          </div>

          {/* User Status Details */}
          <div className="text-left">
            <span className="text-xs font-extrabold text-[#6B1E1E] block leading-none">
              {activeThread.name}
            </span>
            <span className="text-[9px] font-bold text-green-600">
              Online
            </span>
          </div>

        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5">
          {/* Toggle Virtual Keyboard status marker */}
          <button
            onClick={() => setIsKeyboardVisible(!isKeyboardVisible)}
            className={`p-1.5 rounded-full transition-all flex items-center justify-center gap-1 ${
              isKeyboardVisible ? 'bg-[#6B1E1E] text-white' : 'bg-[#EDE0D0]/50 hover:bg-[#EDE0D0] text-[#6B1E1E]'
            }`}
            title="Sneltoetsenbord aan/uit"
            id="btn_toggle_built_keyboard"
          >
            <Keyboard className="w-4 h-4" />
            <span className="text-[8px] font-black uppercase pr-1">Toetsenbord</span>
          </button>
          
          {/* Quick Gift Candle action */}
          <button 
            onClick={handleCandleGift}
            title="Stuur een kaarsje!"
            className="p-1.5 rounded-full bg-[#E8847A]/20 hover:bg-[#E8847A]/30 text-[#6B1E1E] transition-all flex items-center justify-center"
            id="btn_chat_gift_candle"
          >
            <Flame className="w-4 h-4 text-[#8B2020] animate-pulse" />
          </button>
        </div>
      </div>

      {/* Chat messages layout */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3.5 bg-gradient-to-b from-[#F5EDE3] to-[#EDE0D0]/50 min-h-[140px] text-left">
        
        {activeThread.messages.map((msg) => {
          const isMe = msg.sender === 'me';
          return (
            <div 
              key={msg.id}
              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[85%] ${isMe ? 'ml-auto' : 'mr-auto'}`}
            >
              {/* Message block */}
              <div 
                className={`py-2 px-3.5 rounded-2xl relative shadow-xs text-left ${
                  isMe 
                    ? 'bg-[#6B1E1E] text-white rounded-tr-sm' 
                    : 'bg-white text-[#6B1E1E] border border-[#6B1E1E]/5 rounded-tl-sm'
                }`}
              >
                {/* Special high-fidelity graphic virtual candle mockup (matched with "send/upload phase" style) */}
                {msg.candleTag && msg.image ? (() => {
                  const candle = getCandleByImage(msg.image);
                  return (
                    <div className="my-2.5 mx-auto py-3 px-4 bg-black/15 dark:bg-black/35 rounded-xl border border-white/10 flex flex-col items-center justify-center relative shadow-inner overflow-hidden max-w-[210px]">
                      <div className="absolute inset-0 bg-radial from-[#FFCDA3]/10 to-transparent pointer-events-none" />
                      
                      {/* Burning candle mock body container */}
                      <div className="relative w-20 h-44 flex flex-col items-center justify-end mb-2 mt-4">
                        
                        {/* Variant Pill Label */}
                        <div className="absolute top-[-22px] bg-white/20 backdrop-blur-xs border border-white/20 px-2 py-0.5 rounded-full text-[7px] font-black uppercase tracking-wider text-white">
                          {candle.name}
                        </div>

                        {/* Flame spark flicker glow */}
                        <div className="absolute top-1.5 w-7 h-7 bg-gradient-to-t from-red-600 to-amber-200 rounded-full filter blur-md animate-ping opacity-60" />
                        <div className={`absolute top-2 w-4 h-7 bg-gradient-to-t ${candle.flameColor} rounded-full filter blur-xs animate-pulse opacity-95`} />
                        
                        {/* Wick */}
                        <div className="w-0.5 h-2.5 bg-neutral-900 rounded-sm mb-[-2px] relative z-10" />

                        {/* Glass CleanLight candle product body */}
                        <div className="w-11 h-26 bg-gradient-to-b from-white/95 via-white/50 to-black/40 rounded-t-lg rounded-b-xs shadow-md relative overflow-hidden flex flex-col justify-between p-1.5 border border-white/25">
                          
                          {/* Liquid colored wax layer */}
                          <div 
                            className="absolute bottom-0 left-0 right-0 top-1/3 opacity-30 pointer-events-none"
                            style={{ backgroundColor: candle.color }}
                          />

                          {/* Round scent photo illustration label */}
                          <div className="w-7 h-7 rounded-full overflow-hidden mx-auto mt-2.5 border border-white/45 relative shadow-inner z-10 bg-neutral-100 shrink-0">
                            <img src={candle.image} alt={candle.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>

                          {/* Branding texts */}
                          <div className="relative z-10 text-center mb-0.5">
                            <span className="text-[5px] tracking-wider text-white font-black block uppercase leading-none">BOLSIUS</span>
                            <span className="text-[4px] text-[#EDE0D0]/70 font-black tracking-wider block uppercase leading-none">CLEANLIGHT</span>
                          </div>
                        </div>
                      </div>

                      {/* Info footer */}
                      <span className="text-[7.5px] font-black text-amber-200 tracking-wider uppercase flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 text-amber-300 animate-spin" />
                        Schoon brandend sfeerlicht
                      </span>
                    </div>
                  );
                })() : msg.image ? (
                  /* Fallback preview if image exists but not a proper candleTag */
                  <div className="mb-1.5 rounded-xl overflow-hidden border border-[#6B1E1E]/10 max-w-[190px] mx-auto bg-neutral-100">
                    <img 
                      src={msg.image} 
                      alt="Candle gift" 
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover" 
                    />
                  </div>
                ) : null}

                <p className="text-xs font-semibold leading-relaxed whitespace-pre-wrap">
                  {msg.text}
                </p>

                {/* Flame decoration tag */}
                {msg.candleTag && (
                  <div className="mt-1.5 pt-1.5 border-t border-[#EDE0D0]/20 flex items-center gap-1.5 text-[8.5px] font-black text-[#E8847A] uppercase tracking-widest leading-none">
                    <Flame className="w-3 h-3 text-[#E8847A] fill-current animate-pulse" />
                    <span>Virtuele Bolsius geurcadeau 🕯️</span>
                  </div>
                )}
              </div>

              {/* Timestamp label spacer */}
              <span className="text-[8px] text-[#6B1E1E]/40 font-bold mt-1 px-1">
                {msg.time}
              </span>
            </div>
          );
        })}

        <div ref={chatBottomRef} />
      </div>

      {/* Message input form layout controllers */}
      <div className="bg-white border-t border-[#6B1E1E]/10 sticky bottom-0 z-10 shrink-0">
        
        <form 
          onSubmit={handleSend}
          className="p-3 flex items-center gap-2 bg-white"
        >
          {/* Quick Gift Trigger */}
          <button 
            type="button"
            onClick={handleCandleGift}
            className="w-8 h-8 rounded-full bg-[#E8847A]/20 hover:bg-[#E8847A]/35 text-[#8B2020] flex items-center justify-center shrink-0 transition-colors focus:outline-none"
            id="btn_chat_plus"
            title="Stoor brandend geurkaarsje"
          >
            <Plus className="w-4.5 h-4.5" />
          </button>

          {/* Input Textbox */}
          <div className="relative flex-1">
            <input
              type="text"
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              placeholder="Typ een bericht of klik de letters..."
              className="w-full pl-3.5 pr-10 py-2 bg-[#F5EDE3]/65 hover:bg-[#F5EDE3]/90 focus:bg-white text-xs text-[#6B1E1E] placeholder-[#6B1E1E]/40 rounded-full border border-[#6B1E1E]/10 focus:outline-none focus:ring-1 focus:ring-[#6B1E1E]/40 transition-all font-semibold"
              id="input_chat_box"
            />
            
            {/* Quick Scented Candle Emoji Appender */}
            <button 
              type="button" 
              onClick={() => setTypedMessage(prev => prev + ' 🕯️')}
              className="absolute inset-y-0 right-2 flex items-center px-1 text-[#E8847A] hover:text-[#8B2020] cursor-pointer"
              title="Voeg kaars-icon toe"
            >
              <Flame className="w-4 h-4 fill-current text-[#E8847A]" />
            </button>
          </div>

          {/* Type trigger button send */}
          {typedMessage.trim() ? (
            <motion.button
              type="submit"
              whileTap={{ scale: 0.93 }}
              className="w-8 h-8 bg-[#6B1E1E] text-white rounded-full flex items-center justify-center shrink-0 shadow-sm hover:bg-[#8B2020] transition-colors focus:outline-none cursor-pointer"
              id="btn_chat_send"
            >
              <Send className="w-3.5 h-3.5" />
            </motion.button>
          ) : (
            <button
              type="button"
              onClick={() => alert('Spraakbericht opname is geactiveerd... (Simulatie)')}
              className="w-8 h-8 bg-[#EDE0D0] hover:bg-[#EDE0D0]/80 text-[#6B1E1E] rounded-full flex items-center justify-center shrink-0 transition-colors focus:outline-none"
              id="btn_chat_mic"
            >
              <Mic className="w-3.5 h-3.5" />
            </button>
          )}
        </form>

        {/* --- PREMIUM INTERACTIVE MOBILE KEYBOARD MODULE --- */}
        <AnimatePresence>
          {isKeyboardVisible && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-[#EDDBC5] p-2 border-t border-[#6B1E1E]/15 overflow-hidden select-none select-none text-left"
              id="virtual_phone_keypad"
            >
              {/* Keyboard Instruction Bar */}
              <div className="flex justify-between items-center px-1 pb-1.5 opacity-85">
                <span className="text-[8.5px] font-black uppercase text-[#6B1E1E]/60 tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                  Bolsius Smart Keyboard Actief ⌨️
                </span>
                <button
                  type="button"
                  onClick={() => setIsKeyboardVisible(false)}
                  className="text-[9px] font-black text-[#6B1E1E]/60 hover:text-red-700 uppercase"
                >
                  sluit
                </button>
              </div>

              {/* Rows segment */}
              <div className="space-y-1.5 max-w-sm mx-auto">
                {layoutMode === 'abc' ? (
                  <>
                    {/* Row 1 */}
                    <div className="flex justify-center gap-1">
                      {abcRow1.map(key => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleKeyPress(key)}
                          className="flex-1 max-w-[32px] h-7.5 bg-white active:bg-neutral-200 border-b border-[#6B1E1E]/15 text-[11px] font-extrabold text-[#6B1E1E] rounded-md transition-colors shadow-xs select-none uppercase focus:outline-none touch-manipulation"
                        >
                          {isShiftActive ? key.toUpperCase() : key.toLowerCase()}
                        </button>
                      ))}
                    </div>

                    {/* Row 2 */}
                    <div className="flex justify-center gap-1 px-1.5">
                      {abcRow2.map(key => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleKeyPress(key)}
                          className="flex-1 max-w-[34px] h-7.5 bg-white active:bg-neutral-200 border-b border-[#6B1E1E]/15 text-[11px] font-extrabold text-[#6B1E1E] rounded-md transition-colors shadow-xs select-none uppercase focus:outline-none touch-manipulation"
                        >
                          {isShiftActive ? key.toUpperCase() : key.toLowerCase()}
                        </button>
                      ))}
                    </div>

                    {/* Row 3 */}
                    <div className="flex justify-center gap-1">
                      {abcRow3.map(key => {
                        const isSpecial = ['⇧', '⌫'].includes(key);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleKeyPress(key)}
                            className={`flex-1 h-7.5 border-b border-[#6B1E1E]/15 text-[11px] font-extrabold rounded-md shadow-xs select-none focus:outline-none transition-all touch-manipulation ${
                              isSpecial 
                                ? isShiftActive && key === '⇧'
                                  ? 'bg-[#6B1E1E] text-white max-w-[42px]'
                                  : 'bg-neutral-300 text-[#4B1E1E] max-w-[42px]'
                                : 'bg-white text-[#6B1E1E] max-w-[32px]'
                            }`}
                          >
                            {key}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Row 1 (Numbers) */}
                    <div className="flex justify-center gap-1">
                      {numRow1.map(key => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleKeyPress(key)}
                          className="flex-1 max-w-[32px] h-7.5 bg-white active:bg-neutral-200 border-b border-[#6B1E1E]/15 text-[11px] font-extrabold text-[#6B1E1E] rounded-md transition-colors shadow-xs select-none focus:outline-none touch-manipulation"
                        >
                          {key}
                        </button>
                      ))}
                    </div>

                    {/* Row 2 (Symbols 1) */}
                    <div className="flex justify-center gap-1">
                      {numRow2.map(key => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleKeyPress(key)}
                          className="flex-1 max-w-[32px] h-7.5 bg-white active:bg-neutral-200 border-b border-[#6B1E1E]/15 text-[11px] font-extrabold text-[#6B1E1E] rounded-md transition-colors shadow-xs select-none focus:outline-none touch-manipulation"
                        >
                          {key}
                        </button>
                      ))}
                    </div>

                    {/* Row 3 (Symbols 2) */}
                    <div className="flex justify-center gap-1 px-2.5">
                      {numRow3.map(key => {
                        const isSpecial = key === '⌫' || key === '#+=';
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleKeyPress(key)}
                            className={`flex-1 h-7.5 border-b border-[#6B1E1E]/15 text-[11px] font-extrabold rounded-md shadow-xs select-none focus:outline-none transition-colors touch-manipulation ${
                              isSpecial 
                                ? 'bg-neutral-300 text-[#6B1E1E] max-w-[42px]' 
                                : 'bg-white text-[#6B1E1E] max-w-[34px]'
                            }`}
                          >
                            {key}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* Bottom Row Helper (Controls: Layout, Spacebar, Send) */}
                <div className="flex justify-center gap-1 px-1">
                  {/* Mode switcher 123 / ABC */}
                  <button
                    type="button"
                    onClick={() => setLayoutMode(layoutMode === 'abc' ? '123' : 'abc')}
                    className="w-14 h-8 bg-neutral-300/90 hover:bg-neutral-300 active:bg-neutral-400 border-b border-[#6B1E1E]/15 rounded-md text-[10px] font-black uppercase text-[#6B1E1E] focus:outline-none cursor-pointer"
                  >
                    {layoutMode === 'abc' ? '?123' : 'ABC'}
                  </button>

                  {/* Spacespace */}
                  <button
                    type="button"
                    onClick={() => handleKeyPress('Spatie')}
                    className="flex-1 h-8 bg-white border-b border-[#6B1E1E]/15 rounded-md text-[10px] font-black uppercase text-[#6B1E1E]/60 focus:outline-none touch-manipulation"
                  >
                    Spatie
                  </button>

                  {/* Send inside keyboard */}
                  <button
                    type="button"
                    onClick={() => handleSend()}
                    disabled={!typedMessage.trim()}
                    className={`w-18 h-8 rounded-md text-[10px] font-black uppercase tracking-wider focus:outline-none cursor-pointer transition-all ${
                      typedMessage.trim()
                        ? 'bg-[#6B1E1E] hover:bg-[#8B2020] text-white border-b border-[#6B1E1E]/30'
                        : 'bg-neutral-300/50 text-[#6B1E1E]/30 border-b border-transparent cursor-not-allowed'
                    }`}
                  >
                    Verstuur
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
