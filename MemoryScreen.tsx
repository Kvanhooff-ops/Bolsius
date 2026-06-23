import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Trophy, RefreshCw, HelpCircle } from 'lucide-react';

interface MemoryScreenProps {
  onNavigate: (screenId: number) => void;
}

interface Card {
  id: number;
  pairId: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryScreen({ onNavigate }: MemoryScreenProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [matchesCount, setMatchesCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const iconsPool = ['🕯️', '🔥', '🌸', '🪵', '🍋', '🌿', '☕', '🍎'];

  // Initialize and shuffle card board state on start or reset
  const initializeGame = () => {
    // Generate 8 pairs of cards
    const initialCards: Card[] = [];
    let idCounter = 0;
    
    iconsPool.forEach((emoji, pairId) => {
      initialCards.push({ id: idCounter++, pairId, emoji, isFlipped: false, isMatched: false });
      initialCards.push({ id: idCounter++, pairId, emoji, isFlipped: false, isMatched: false });
    });

    // Durstenfeld shuffle algorithms
    for (let i = initialCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [initialCards[i], initialCards[j]] = [initialCards[j], initialCards[i]];
    }

    setCards(initialCards);
    setFlippedIndices([]);
    setAttempts(0);
    setMatchesCount(0);
    setGameOver(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (index: number) => {
    // Do not allow clicking already matched, locked or flipped cards, or card processing lock
    if (cards[index].isFlipped || cards[index].isMatched || flippedIndices.length >= 2) return;

    // Flip card
    const updatedCards = [...cards];
    updatedCards[index].isFlipped = true;
    setCards(updatedCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    // Check for matchups if 2 cards are flipped
    if (newFlipped.length === 2) {
      setAttempts(prev => prev + 1);
      const [firstIdx, secondIdx] = newFlipped;

      if (cards[firstIdx].pairId === cards[secondIdx].pairId) {
        // MATCH!
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstIdx].isMatched = true;
          matchedCards[secondIdx].isMatched = true;
          setCards(matchedCards);
          setFlippedIndices([]);
          
          const newMatchesCount = matchesCount + 1;
          setMatchesCount(newMatchesCount);

          if (newMatchesCount === 8) {
            setGameOver(true);
          }
        }, 600);
      } else {
        // MISMATCH! Flip them back down
        setTimeout(() => {
          const revertedCards = [...cards];
          revertedCards[firstIdx].isFlipped = false;
          revertedCards[secondIdx].isFlipped = false;
          setCards(revertedCards);
          setFlippedIndices([]);
        }, 1200);
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] justify-between relative select-none pb-20 text-[#6B1E1E]">
      
      {/* Header bar */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-[#F5EDE3]/90 backdrop-blur-md z-10 border-b border-[#6B1E1E]/5 shrink-0">
        <button 
          onClick={() => onNavigate(3)}
          className="p-1.5 rounded-full hover:bg-[#6B1E1E]/5 text-[#6B1E1E] transition-colors"
          id="btn_memory_back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-extrabold text-sm text-[#6B1E1E]">Kaarsenmemory</span>
        <div className="w-8 h-8 flex items-center justify-center">
          <Trophy className="w-4 h-4 text-[#E8847A]" />
        </div>
      </div>

      <div className="flex-1 p-4 flex flex-col justify-between items-center">
        
        {/* Game Stats counters */}
        <div className="w-full flex justify-between items-center bg-[#EDE0D0]/50 p-3 rounded-2xl border border-[#6B1E1E]/5 text-[11px] font-bold">
          <div>Pogingen: <span className="text-md font-black text-[#8B2020]">{attempts}</span></div>
          <div>Paren gevonden: <span className="text-md font-black text-[#8B2020]">{matchesCount}/8</span></div>
        </div>

        {/* 4x4 Grid of Cards */}
        <div className="grid grid-cols-4 gap-2.5 my-3 w-full self-center" id="memory_game_grid">
          {cards.map((card, i) => {
            const isFlippedOrMatched = card.isFlipped || card.isMatched;
            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(i)}
                className="aspect-square w-full perspective-1000 cursor-pointer"
                id={`memory_card_${i}`}
              >
                <div 
                  className={`w-full h-full duration-300 transform-style-3d relative rounded-xl border border-[#6B1E1E]/20 text-md font-black flex items-center justify-center shadow-xs transition-transform ${
                    isFlippedOrMatched ? 'rotate-y-180 bg-white' : 'bg-[#6B1E1E] hover:bg-[#8B2020]'
                  }`}
                >
                  {/* Front card showing icon */}
                  {isFlippedOrMatched ? (
                    <span className="text-2xl filter drop-shadow-sm select-none">{card.emoji}</span>
                  ) : (
                    /* Back card showing help fallback indicator */
                    <HelpCircle className="w-5 h-5 text-[#EDE0D0] opacity-35" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Restart controller widget action button */}
        <button
          onClick={initializeGame}
          className="w-full py-3 px-5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-[0.98]"
          id="btn_reset_memory"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Opnieuw Spelen
        </button>

      </div>

      {/* Game Over Modal popup display alert overlay details */}
      {gameOver && (
        <div className="absolute inset-0 bg-[#6B1E1E]/90 backdrop-blur-xs flex items-center justify-center z-50 p-6">
          <div 
            className="bg-[#F5EDE3] text-[#6B1E1E] p-6 rounded-[32px] text-center border-2 border-[#E8847A] shadow-2xl max-w-sm space-y-4"
            id="memory_finished_modal"
          >
            <div className="w-16 h-16 bg-yellow-500/10 text-yellow-500 rounded-full flex items-center justify-center mx-auto text-3xl">
              🏆
            </div>
            
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#E8847A]">Geweldig Gedaan!</span>
              <h3 className="text-lg font-black leading-tight">Memory Opgelost!</h3>
              <p className="text-xs text-[#6B1E1E]/70 font-semibold leading-normal pt-1">
                Je hebt alle paren gevonden in slechts <span className="font-exrabold text-[#8B2020]">{attempts} pogingen</span>! 
                Hiermee verdien je 50 bonus credits voor de Bolsius Lounge spaarpunten.
              </p>
            </div>

            <div className="pt-1.5 flex gap-2">
              <button
                onClick={initializeGame}
                className="flex-1 py-2.5 bg-[#EDE0D0] hover:bg-[#EDE0D0]/80 text-[#6B1E1E] font-black rounded-xl text-xs transition-colors"
                id="btn_memory_game_replay"
              >
                Nog eens
              </button>
              <button
                onClick={() => onNavigate(3)}
                className="flex-1 py-2.5 bg-[#6B1E1E] hover:bg-[#8B2020] text-white font-black rounded-xl text-xs transition-colors shadow-sm"
              >
                Gaan naar Home
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
