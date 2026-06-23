/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutGrid, 
  Calendar, 
  Plus, 
  Play, 
  User, 
  Flame, 
  Sparkles, 
  Smartphone, 
  Volume2, 
  Wifi, 
  BatteryLow,
  CheckCircle2,
  ListRestart,
  Presentation,
  Eye,
  EyeOff
} from 'lucide-react';

// Import our interactive screen components
import WelcomeScreen from './components/WelcomeScreen';
import LoginScreen from './components/LoginScreen';
import DashboardScreen from './components/DashboardScreen';
import MomentenScreen from './components/MomentenScreen';
import ReleasesScreen from './components/ReleasesScreen';
import SeizoenenScreen from './components/SeizoenenScreen';
import FriendsScreen from './components/FriendsScreen';
import FestivalScreen from './components/FestivalScreen';
import WinWheelScreen from './components/WinWheelScreen';
import MemoryScreen from './components/MemoryScreen';
import MusicLockedScreen from './components/MusicLockedScreen';
import MusicScreen from './components/MusicScreen';
import MessagesScreen from './components/MessagesScreen';
import SendCandleScreen from './components/SendCandleScreen';
import ChatScreen from './components/ChatScreen';
import ScanScreen from './components/ScanScreen';
import SuccessScreen from './components/SuccessScreen';
import CreditsScreen from './components/CreditsScreen';
import CalendarScreen from './components/CalendarScreen';
import ProfileScreen from './components/ProfileScreen';

// Types
import { TabId, ScreenId, ChatThread, Message } from './types';

export default function App() {
  // Global App States
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeScreen, setActiveScreen] = useState<ScreenId>(1);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [userName, setUserName] = useState<string>('Julia Yvonne');
  const [scannedCount, setScannedCount] = useState<number>(3);
  const [showWinWheelModal, setShowWinWheelModal] = useState<boolean>(false);
  const [wonPrizes, setWonPrizes] = useState<string[]>([]);
  const [isFestivalClaimed, setIsFestivalClaimed] = useState<boolean>(false);
  const [userPoints, setUserPoints] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('bolsius_user_points');
      return saved ? parseInt(saved, 10) : 150;
    }
    return 150;
  });

  const changePoints = (amount: number) => {
    setUserPoints(prev => {
      const updated = Math.max(0, prev + amount);
      if (typeof window !== 'undefined') {
        localStorage.setItem('bolsius_user_points', String(updated));
      }
      return updated;
    });
  };

  const [pendingLogin, setPendingLogin] = useState<{ name: string; method: 'normal' | 'instagram' } | null>(null);
  const [showTermsModal, setShowTermsModal] = useState<boolean>(false);
  const [termsAgreed, setTermsAgreed] = useState<boolean>(false);
  const [pitchMode, setPitchMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('pitch_mode') === 'true';
    }
    return false;
  });

  // Synchronized dynamic goals calculation to make percentages completely consistent across screens
  const extraPoints = typeof window !== 'undefined' 
    ? localStorage.getItem('extra_points_enabled') !== 'false' 
    : true;
  const currentPercentage = Math.min(100, Math.round((userPoints / 500) * 100));

  // Chat Data State
  const [chatThreads, setChatThreads] = useState<ChatThread[]>([
    {
      id: 'lotte',
      name: 'Lotte',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
      color: '#e84a5f',
      lastMessage: 'Vanavond kaarsjes aan?',
      time: '10:24',
      unreadCount: 1,
      messages: [
        {
          id: 'm1',
          sender: 'other',
          text: 'Heey Julia, heb je zin om vanavond af te spreken?',
          time: '10:15'
        },
        {
          id: 'm2',
          sender: 'me',
          text: 'Ja gezellig! Waar zat je aan te denken?',
          time: '10:20'
        },
        {
          id: 'm3',
          sender: 'other',
          text: 'Vanavond kaarsjes aan?',
          time: '10:24',
          image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=200',
          candleTag: true
        }
      ]
    },
    {
      id: 'milan',
      name: 'Milan',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
      color: '#4285F4',
      lastMessage: 'Heb je de CleanLight al geprobeerd? 🕯️',
      time: 'Gisteren',
      unreadCount: 0,
      messages: [
        {
          id: 'mil_1',
          sender: 'other',
          text: 'Heb je de CleanLight al geprobeerd? 🕯️ Ik brand nu Fris Linnen!',
          time: 'Gisteren 17:40',
          image: 'https://images.unsplash.com/photo-1572726710708-2079af593eb2?auto=format&fit=crop&q=80&w=200',
          candleTag: true
        }
      ]
    },
    {
      id: 'sanne',
      name: 'Sanne',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
      color: '#F0A090',
      lastMessage: 'Gezellig gisteren!',
      time: '9 Jun',
      unreadCount: 0,
      messages: [
        {
          id: 'san_1',
          sender: 'other',
          text: 'Gezellig gisteren! We moeten snel weer bijkletsen.',
          time: '9 Jun 15:30'
        }
      ]
    },
    {
      id: 'rick',
      name: 'Rick',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
      color: '#6B1E1E',
      lastMessage: 'Ik scoor zo nieuwe refills',
      time: '8 Jun',
      unreadCount: 0,
      messages: [
        {
          id: 'ric_1',
          sender: 'other',
          text: 'Ik scoor zo nieuwe refills bij de winkel. Welke geur wilde jij ook alweer?',
          time: '8 Jun 11:20'
        }
      ]
    },
    {
      id: 'lars',
      name: 'Lars van Leeuwen',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
      color: '#CD486B',
      lastMessage: 'Heey Julia, gaan we vanavond kaarsjes branden? 🕯️',
      time: '14:20',
      unreadCount: 1,
      messages: [
        {
          id: 'lar_1',
          sender: 'other',
          text: 'Heey Julia, gaan we vanavond kaarsjes branden? 🕯️ Heb de nieuwe CleanLight Romige Vanille gehaald!',
          time: '14:20',
          image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=200',
          candleTag: true
        }
      ]
    },
    {
      id: 'bente',
      name: 'Bente de Kok',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
      color: '#833AB4',
      lastMessage: 'De Herfst Cozy afspeellijst is super 🍂',
      time: 'Gisteren',
      unreadCount: 0,
      messages: [
        {
          id: 'ben_1',
          sender: 'other',
          text: 'De Herfst Cozy afspeellijst in de Bolsius app is echt super geworden B)',
          time: 'Gisteren 19:40'
        }
      ]
    },
    {
      id: 'sem',
      name: 'Sem Verhoeven',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
      color: '#FCAF45',
      lastMessage: 'De Sweet Serenity is echt mijn favoriet! 🕯️',
      time: '9 Jun',
      unreadCount: 0,
      messages: [
        {
          id: 'sem_1',
          sender: 'other',
          text: 'De Sweet Serenity is echt mijn favoriete CleanLight geworden!',
          time: '9 Jun 12:15',
          image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&q=80&w=200',
          candleTag: true
        }
      ]
    },
    {
      id: 'iris',
      name: 'Iris Warmte',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
      color: '#405DE6',
      lastMessage: 'Kijk mijn gezellige kamer eens! 🕯️',
      time: '1 Jun',
      unreadCount: 0,
      messages: [
        {
          id: 'iri_1',
          sender: 'other',
          text: 'Kijk mijn gezellige kamer eens met de sfeervolle Lavendel Rust brandend! 🕯️',
          time: '1 Jun',
          image: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=200',
          candleTag: true
        }
      ]
    }
  ]);

  const [activeThreadId, setActiveThreadId] = useState<string>('lotte');
  const [loginMethod, setLoginMethod] = useState<'normal' | 'instagram'>('normal');

  const selectedThread = chatThreads.find(t => t.id === activeThreadId) || chatThreads[0];

  // Handler for login completion
  const handleLoginSuccess = (name: string, method: 'normal' | 'instagram' = 'normal') => {
    setPendingLogin({ name, method });
    setShowTermsModal(true);
    setTermsAgreed(false);
  };

  const handleConfirmTerms = () => {
    if (pendingLogin) {
      setUserName(pendingLogin.name || 'Sarah Jansen');
      setLoginMethod(pendingLogin.method);
      setIsLoggedIn(true);
      setActiveScreen(3); // Dashboard
      setActiveTab('home');
      setPendingLogin(null);
    }
    setShowTermsModal(false);
  };

  const handleDeclineTerms = () => {
    setPendingLogin(null);
    setShowTermsModal(false);
    setActiveScreen(2); // Retain on login screen
  };

  // Handler for logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveScreen(1); // Onboarding Welkom
    setActiveTab('home');
  };

  // Handler for sending messages in ChatScreen
  const handleSendMessage = (threadId: string, text: string, image?: string, candleTag?: boolean) => {
    const now = new Date();
    const formattedTime = `${now.getHours()}:${now.getMinutes() < 10 ? '0' : ''}${now.getMinutes()}`;
    
    setChatThreads(prev => prev.map(thread => {
      if (thread.id === threadId) {
        const updatedMsg: Message = {
          id: `m_${Date.now()}`,
          sender: 'me',
          text: text,
          time: formattedTime,
          image: image,
          candleTag: candleTag
        };
        return {
          ...thread,
          lastMessage: text,
          time: formattedTime,
          messages: [...thread.messages, updatedMsg]
        };
      }
      return thread;
    }));
  };

  // Mark chat as read when opening a thread
  const handleSelectThread = (threadId: string) => {
    setActiveThreadId(threadId);
    setChatThreads(prev => prev.map(thread => {
      if (thread.id === threadId) {
        return { ...thread, unreadCount: 0 };
      }
      return thread;
    }));
  };

  // Navigation handlers from bottom navigation
  const handleTabClick = (tabId: TabId) => {
    if (!isLoggedIn) {
      // Allow preview switches if logged out too, but usually login is required
      setIsLoggedIn(true); // Auto logs-in as guest to improve experience
    }
    
    setActiveTab(tabId);
    if (tabId === 'home') {
      setActiveScreen(3); // Home Dashboard
    } else if (tabId === 'agenda') {
      setActiveScreen(19); // Agenda
    } else if (tabId === 'scan') {
      setActiveScreen(16); // Product Scan
    } else if (tabId === 'music') {
      setActiveScreen(scannedCount >= 6 ? 12 : 11); // Unlocked or Locked Music
    } else if (tabId === 'profile') {
      setActiveScreen(20); // Profiel/Instellingen
    }
  };

  // Complete a product scan
  const handleScanSuccess = () => {
    setScannedCount(prev => prev + 1); // Progress 10/20 becomes 11/20
    changePoints(50); // Dynamically award 50 points to scan rewards balance
    setActiveScreen(17); // Scherm 17: Succesbericht na scan
  };

  // Returns current active view component based on screenId
  const renderScreen = (screenId: ScreenId) => {
    switch (screenId) {
      case 1:
        return <WelcomeScreen onNavigate={setActiveScreen} />;
      case 2:
        return <LoginScreen onNavigate={setActiveScreen} onLoginSuccess={handleLoginSuccess} />;
      case 3:
        return (
          <DashboardScreen 
            onNavigate={setActiveScreen} 
            onTabChange={handleTabClick} 
            userName={userName} 
            scannedCount={scannedCount}
            onOpenWinWheelPopup={() => setShowWinWheelModal(true)}
            userPoints={userPoints}
          />
        );
      case 4:
        return (
          <MomentenScreen 
            onNavigate={setActiveScreen} 
            scannedCount={scannedCount} 
            onSimulateScan={() => {
              setScannedCount(prev => prev + 1);
            }} 
          />
        );
      case 5:
        return <ReleasesScreen onNavigate={setActiveScreen} />;
      case 6:
        return <SeizoenenScreen onNavigate={setActiveScreen} />;
      case 7:
        return (
          <MessagesScreen 
            onNavigate={setActiveScreen} 
            chatThreads={chatThreads} 
            onSelectThread={handleSelectThread} 
            loginMethod={loginMethod}
            onStartChat={(name, avatar) => {
              const matchedId = name.toLowerCase().replace(/\s+/g, '_');
              const existingThread = chatThreads.find(t => t.id === matchedId || t.name.toLowerCase() === name.toLowerCase());
              if (existingThread) {
                setActiveThreadId(existingThread.id);
              } else {
                const newThread = {
                  id: matchedId,
                  name: name,
                  avatar: avatar,
                  color: '#6B1E1E',
                  lastMessage: 'Gezellig dat we verbonden zijn! 🕯️',
                  time: 'Nu',
                  unreadCount: 0,
                  messages: [
                    {
                      id: `msg_init_${Date.now()}`,
                      sender: 'other',
                      text: `Hoi! Super leuk dat we nu gelinkt zijn in de Bolsius app! 🕯️ Welk geurkaarsje zullen we vanavond samen virtueel gaan branden?`,
                      time: 'Nu'
                    }
                  ]
                };
                setChatThreads(prev => [newThread, ...prev]);
                setActiveThreadId(matchedId);
              }
              setActiveScreen(15); // Directly open ChatScreen
            }}
            initialSubTab="friends"
          />
        );
      case 8:
        return (
          <FestivalScreen 
            onNavigate={setActiveScreen} 
            isFestivalClaimed={isFestivalClaimed}
            onClaimFestival={() => setIsFestivalClaimed(true)}
            userPoints={userPoints}
            onChangePoints={changePoints}
          />
        );
      case 9:
        return (
          <WinWheelScreen 
            onNavigate={setActiveScreen} 
            onPrizeWon={(prizeText) => {
              if (prizeText !== 'Niets') {
                setWonPrizes(prev => {
                  // Keep won prizes recorded in the profile
                  return [...prev, prizeText];
                });
                // Increase simulated scan credits to unlock rewards
                setScannedCount(prev => Math.min(20, prev + 1));
                changePoints(50); // Reward extra 50 points on win wheel
              }
            }}
          />
        );
      case 10:
        return <MemoryScreen onNavigate={setActiveScreen} />;
      case 11:
        return (
          <MusicLockedScreen 
            onNavigate={setActiveScreen} 
            scannedCount={scannedCount} 
            onSimulateScan={() => {
              setScannedCount(prev => prev + 1);
            }} 
          />
        );
      case 12:
        return <MusicScreen />;
      case 13:
        return (
          <MessagesScreen 
            onNavigate={setActiveScreen} 
            chatThreads={chatThreads} 
            onSelectThread={handleSelectThread} 
            loginMethod={loginMethod}
            onStartChat={(name, avatar) => {
              const matchedId = name.toLowerCase().replace(/\s+/g, '_');
              const existingThread = chatThreads.find(t => t.id === matchedId || t.name.toLowerCase() === name.toLowerCase());
              if (existingThread) {
                setActiveThreadId(existingThread.id);
              } else {
                const newThread = {
                  id: matchedId,
                  name: name,
                  avatar: avatar,
                  color: '#6B1E1E',
                  lastMessage: 'Gezellig dat we verbonden zijn! 🕯️',
                  time: 'Nu',
                  unreadCount: 0,
                  messages: [
                    {
                      id: `msg_init_${Date.now()}`,
                      sender: 'other',
                      text: `Hoi! Super leuk dat we nu gelinkt zijn in de Bolsius app! 🕯️ Welk geurkaarsje zullen we vanavond samen virtueel gaan branden?`,
                      time: 'Nu'
                    }
                  ]
                };
                setChatThreads(prev => [newThread, ...prev]);
                setActiveThreadId(matchedId);
              }
              setActiveScreen(15); // Directly open ChatScreen
            }}
            initialSubTab="chats"
          />
        );
      case 14:
        return (
          <SendCandleScreen 
            onNavigate={setActiveScreen} 
            chatThreads={chatThreads}
            onSendSuccess={(contactId, text, image, candleTag) => {
              handleSendMessage(contactId, text, image, candleTag);
              setActiveThreadId(contactId);
            }} 
          />
        );
      case 15:
        return (
          <ChatScreen 
            onNavigate={setActiveScreen} 
            activeThread={selectedThread} 
            onSendMessage={handleSendMessage} 
          />
        );
      case 16:
        return <ScanScreen onNavigate={setActiveScreen} onScanComplete={handleScanSuccess} />;
      case 17:
        return (
          <SuccessScreen 
            onNavigate={setActiveScreen} 
            onContinue={() => setActiveScreen(3)} 
            userName={userName} 
          />
        );
      case 18:
        return <CreditsScreen onNavigate={setActiveScreen} scannedCount={scannedCount} userPoints={userPoints} />;
      case 19:
        return <CalendarScreen />;
      case 20:
        return (
          <ProfileScreen 
            onNavigate={setActiveScreen} 
            onLogout={handleLogout} 
            userName={userName} 
            wonPrizes={wonPrizes} 
            isFestivalClaimed={isFestivalClaimed} 
            onUpdateUserName={setUserName}
          />
        );
      default:
        return <WelcomeScreen onNavigate={setActiveScreen} />;
    }
  };

  // Helper lists of 20 screens for administrative jumper panel
  const adminScreens = [
    { id: 1, label: '1. Onboarding Welkom' },
    { id: 2, label: '2. Inloggen' },
    { id: 3, label: '3. Home Dashboard' },
    { id: 4, label: '4. Momenten (Foto-editor)' },
    { id: 5, label: '5. Nieuwe releases' },
    { id: 6, label: '6. Seizoenen overzicht' },
    { id: 7, label: '7. Nieuwe vrienden zoeken' },
    { id: 8, label: '8. Dagje Weg met Vriend(inn)en' },
    { id: 9, label: '9. Winwiel Rad' },
    { id: 10, label: '10. Spelletje (Memory)' },
    { id: 11, label: '11. Muziek (Vergrendeld)' },
    { id: 12, label: '12. Muziek speler' },
    { id: 13, label: '13. Berichtencentrum' },
    { id: 14, label: '14. Virtueel Kaarsje' },
    { id: 15, label: '15. Chat individueel' },
    { id: 16, label: '16. Product scannen' },
    { id: 17, label: '17. Succes na scannen' },
    { id: 18, label: '18. Credits en Goals' },
    { id: 19, label: '19. Agenda Kalender' },
    { id: 20, label: '20. Profiel & Instellingen' },
  ];

  return (
    <div className="min-h-screen bg-[#F5EDE3] text-[#6B1E1E] py-10 px-4 flex flex-col md:flex-row items-center justify-center gap-8 xl:gap-14 relative overflow-hidden select-none font-sans">
      
      {/* Background Decorative Elements from Natural Tones Theme */}
      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-[#E8847A] opacity-10 pointer-events-none blur-3xl"></div>
      <div className="absolute -bottom-40 -right-20 w-[600px] h-[600px] rounded-full bg-[#8B2020] opacity-5 pointer-events-none blur-3xl"></div>

      {/* Elegant Pitch Mode Toggle Switch (Floating Action) */}
      <button
        onClick={() => {
          const newVal = !pitchMode;
          setPitchMode(newVal);
          if (typeof window !== 'undefined') {
            localStorage.setItem('pitch_mode', String(newVal));
          }
        }}
        className="absolute top-4 right-4 z-50 flex items-center gap-2 bg-[#6B1E1E] hover:bg-[#8B2020] text-[#EDE0D0] px-3.5 py-2.5 rounded-full shadow-lg transition-all active:scale-95 text-[11px] font-extrabold tracking-wide cursor-pointer border border-[#E8847A]/35"
        id="btn_pitch_mode_toggle"
        title={pitchMode ? "Toon emulator bediening" : "Toon enkel telefoon (Pitch modus)"}
      >
        <Presentation className="w-4 h-4 text-[#E8847A]" />
        <span>{pitchMode ? "Emulator Dashboard" : "Schakel Pitch Modus"}</span>
      </button>

      {/* LEFT PANEL: Scan Experience Preview (from Natural Tones Design HTML) */}
      {!pitchMode && (
        <div className="w-72 h-[550px] bg-white/40 border border-[#6B1E1E]/10 rounded-[40px] p-6 shadow-xl backdrop-blur-md hidden xl:flex flex-col justify-between scale-95 opacity-90 transition-all">
          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs shadow-xs text-[#6B1E1E] font-bold">←</div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#6B1E1E]">Scan Product</span>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs shadow-xs text-[#6B1E1E] font-bold">⚡</div>
            </div>
            
            <div className="aspect-square w-full border-2 border-dashed border-[#6B1E1E]/40 rounded-2xl flex items-center justify-center mb-6 relative bg-[#EDE0D0]/10">
               <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#6B1E1E]"></div>
               <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#6B1E1E]"></div>
               <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#6B1E1E]"></div>
               <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#6B1E1E]"></div>
               <div className="text-center px-4">
                 <Flame className="w-10 h-12 text-[#6B1E1E]/30 mx-auto mb-2 animate-pulse" />
                 <p className="text-[10px] text-[#6B1E1E]/60 font-bold leading-normal">Plaats barcode in het kader</p>
               </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#6B1E1E]/5">
            <div className="flex gap-3 items-center mb-2">
              <div className="w-10 h-10 bg-[#EDE0D0] rounded-xl flex items-center justify-center text-lg">🕯️</div>
              <div>
                <p className="text-[11px] font-bold text-[#6B1E1E]">CleanLight Kaars</p>
                <p className="text-[9px] text-[#6B1E1E]/60 font-medium">Bolsius Collection</p>
              </div>
            </div>
            <div className="flex gap-1.5">
              <span className="px-2 py-0.5 bg-[#F0A090]/20 rounded-full text-[8px] font-extrabold text-[#6B1E1E]">Duurzaam</span>
              <span className="px-2 py-0.5 bg-[#F0A090]/20 rounded-full text-[8px] font-extrabold text-[#6B1E1E]">Natuurlijk</span>
            </div>
          </div>
        </div>
      )}

      {/* CENTER COLS: Administrative Jumper Panel & Phone chassis */}
      <div className={`flex flex-col sm:flex-row items-center justify-center gap-8 z-10 ${pitchMode ? 'mx-auto' : ''}`}>
        
        {/* Administrative Quick Jumper Panel */}
        {!pitchMode && (
          <div className="w-full max-w-sm sm:w-80 flex flex-col space-y-5 text-[#6B1E1E]">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#6B1E1E] text-white rounded-full text-[10px] font-black tracking-wider uppercase select-none">
                <Flame className="w-3.5 h-3.5 text-[#E8847A]" />
                <span>Bolsius Connections</span>
              </div>
              
              <h1 className="text-3xl font-extrabold tracking-tight leading-none text-[#6B1E1E]">
                Natural Tones
              </h1>
              <p className="text-xs font-semibold leading-normal text-[#6B1E1E]/80">
                U bevindt zich in de interactieve prototype emulator. Gebruik het schakelpaneel om direct door de 20 prototype schermen te navigeren.
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur-md p-5 rounded-3xl border border-[#6B1E1E]/10 space-y-3.5 shadow-xl select-none">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black tracking-wider uppercase flex items-center gap-1.5 text-[#6B1E1E]">
                  <Smartphone className="w-3.5 h-3.5 text-[#8B2020]" />
                  Schakelpaneel ({activeScreen}/20)
                </h3>
                
                <button 
                  onClick={() => {
                    setIsLoggedIn(false);
                    setActiveScreen(1);
                    setActiveTab('home');
                  }}
                  title="Reset app naar start"
                  className="p-1 rounded-md hover:bg-[#6B1E1E]/10 text-[#6B1E1E] transition-colors"
                  id="btn_admin_reset"
                >
                  <ListRestart className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-1.2 max-h-[220px] overflow-y-auto pr-1.5 custom-scrollbar">
                {adminScreens.map((sc) => {
                  const isActive = activeScreen === sc.id;
                  return (
                    <button
                      key={sc.id}
                      onClick={() => {
                        setActiveScreen(sc.id as ScreenId);
                        if (sc.id >= 3) {
                          setIsLoggedIn(true);
                          // Map bottom tabs properly
                          if ([3, 4, 5, 6, 7, 8, 9, 10, 13, 14, 15, 18].includes(sc.id)) setActiveTab('home');
                          else if (sc.id === 19) setActiveTab('agenda');
                          else if (sc.id === 16 || sc.id === 17) setActiveTab('scan');
                          else if (sc.id === 11 || sc.id === 12) setActiveTab('music');
                          else if (sc.id === 20) setActiveTab('profile');
                        } else {
                          setIsLoggedIn(false);
                        }
                      }}
                      className={`w-full py-1.5 px-3 text-left text-[11px] font-bold rounded-xl transition-all focus:outline-none flex items-center justify-between ${
                        isActive 
                          ? 'bg-[#6B1E1E] text-white shadow-sm font-extrabold' 
                          : 'bg-[#EDE0D0]/30 hover:bg-[#EDE0D0]/70 text-[#6B1E1E]'
                      }`}
                      id={`admin_jump_btn_${sc.id}`}
                    >
                      <span>{sc.label}</span>
                      {isActive && <CheckCircle2 className="w-3.5 h-3.5 text-[#E8847A]" />}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2.5 border-t border-[#6B1E1E]/10 flex items-center justify-between text-[11px] font-bold text-[#6B1E1E]/60">
                <span>Scan Tegoed: {scannedCount}/20</span>
                <button 
                  onClick={() => setScannedCount(prev => prev < 20 ? prev + 1 : 10)}
                  className="text-[#E8847A] hover:underline"
                >
                  + Simuleer scan
                </button>
              </div>
            </div>
          </div>
        )}

        {/* The Interactive Phone chassis styled to match Natural Tones */}
        <div 
          className="w-[375px] h-[768px] rounded-[48px] border-[12px] border-[#6B1E1E] bg-[#F5EDE3] relative shadow-2xl overflow-hidden shrink-0 flex flex-col select-none"
          id="phone_chassis"
        >
          {/* Notch as specified in Design HTML */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-[#6B1E1E] rounded-b-[20px] z-45" />

          {/* Status bar inside screen */}
          <div className="h-10 pt-4 px-6 flex items-center justify-between text-[#6B1E1E] text-[11px] font-bold z-30 shrink-0 pointer-events-none bg-transparent">
            {/* Active Time */}
            <span>11:45</span>
            {/* Telephony signal signals */}
            <div className="flex items-center gap-1.5 pt-0.5">
              <Wifi className="w-3.5 h-3.5" />
              <span className="text-[9px]">5G</span>
              <BatteryLow className="w-4 h-4 rotate-90 relative top-[-1px] text-[#8B2020]" />
            </div>
          </div>

          {/* View content renderer */}
          <div className="flex-1 w-full relative overflow-hidden bg-[#F5EDE3]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScreen}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                {renderScreen(activeScreen)}
              </motion.div>
            </AnimatePresence>

            {/* Win Wheel Modal Overlay in Phone Chassis */}
            <AnimatePresence>
              {showWinWheelModal && (
                <motion.div
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: "100%" }}
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                  className="absolute inset-0 bg-[#F5EDE3] z-45 flex flex-col"
                  id="winwheel_app_popup_modal"
                >
                  {/* Embedded Win Wheel screen inside modal */}
                  <WinWheelScreen 
                    onNavigate={(sc) => {
                      setShowWinWheelModal(false);
                      if (sc !== 3) {
                        setActiveScreen(sc);
                      }
                    }} 
                    onPrizeWon={(prizeText) => {
                      if (prizeText !== 'Niets') {
                        setWonPrizes(prev => {
                          return [...prev, prizeText];
                        });
                        // Update simulated scans count to unlock extras
                        setScannedCount(prev => Math.min(20, prev + 1));
                      }
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Terms & Conditions GDPR Popup Modal */}
            <AnimatePresence>
              {showTermsModal && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 bg-[#6B1E1E]/85 backdrop-blur-xs z-50 flex items-center justify-center p-4.5"
                  id="terms_consent_popup_modal"
                >
                  <motion.div 
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    className="bg-[#F5EDE3] w-full rounded-[30px] p-5.5 text-[#6B1E1E] space-y-4 border-2 border-[#E8847A] shadow-2xl flex flex-col justify-between max-h-[92%] overflow-y-auto custom-scrollbar"
                  >
                    <div className="space-y-3.5">
                      {/* Brand Icon Header */}
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-10 h-10 bg-[#6B1E1E] rounded-full flex items-center justify-center text-[#EDE0D0] animate-pulse">
                          <Flame className="w-5 h-5 text-[#E8847A]" />
                        </div>
                      </div>

                      <div className="text-center space-y-1">
                        <h3 className="text-md font-black tracking-tight text-[#6B1E1E]">Profielvoorwaarden Check 🌿</h3>
                        <p className="text-[10.5px] text-[#6B1E1E]/80 font-bold">
                          Geef akkoord voor we samen sfeer scheppen
                        </p>
                      </div>

                      <p className="text-[10px] text-[#6B1E1E]/80 leading-relaxed font-semibold bg-white/40 p-3 rounded-2xl border border-[#6B1E1E]/5 text-left">
                        Om u te verbinden met sfeervolle rituals, spaardeals en uw sfeervrienden in de Bolsius Lounge, verwerken wij enkele profielgegevens conform de GDPR-richtlijnen.
                      </p>

                      <div className="space-y-2 text-left">
                        <span className="text-[9px] font-black uppercase tracking-wider text-[#E8847A]">Hoe we uw data beschermen:</span>
                        
                        <div className="space-y-1.5">
                          <div className="flex items-start gap-2 text-[10px] bg-white/30 p-2 rounded-xl">
                            <span className="text-[#E8847A] text-[11px] font-black">✓</span>
                            <p className="font-semibold text-[#6B1E1E]/90 leading-normal">
                              <b>Profielgegevens</b>: Uw naam en gekoppelde platformen sfeervol herinneren.
                            </p>
                          </div>
                          
                          <div className="flex items-start gap-2 text-[10px] bg-white/30 p-2 rounded-xl">
                            <span className="text-[#E8847A] text-[11px] font-black">✓</span>
                            <p className="font-semibold text-[#6B1E1E]/90 leading-normal">
                              <b>Spaartegoed</b>: Veilige registratie van gespaarde branduren en winacties.
                            </p>
                          </div>

                          <div className="flex items-start gap-2 text-[10px] bg-white/30 p-2 rounded-xl">
                            <span className="text-[#E8847A] text-[11px] font-black">✓</span>
                            <p className="font-semibold text-[#6B1E1E]/90 leading-normal">
                              <b>Sfeernetwerk</b>: Samenwerking met geselecteerde vrienden voor gedeelde sfeer.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Explicit Consent Checkbox */}
                      <div className="pt-2">
                        <label 
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-white/70 border border-[#6B1E1E]/15 cursor-pointer hover:bg-white select-none transition-colors"
                          id="label_consent_terms"
                        >
                          <input 
                            type="checkbox" 
                            checked={termsAgreed}
                            onChange={(e) => setTermsAgreed(e.target.checked)}
                            className="w-4.5 h-4.5 mt-0.5 accent-[#6B1E1E] rounded cursor-pointer"
                            id="terms_consent_checkbox"
                          />
                          <span className="text-[9.5px] font-black text-[#6B1E1E]/90 leading-normal text-left">
                            Ik ga akkoord met de verwerking van mijn profielgegevens voor Bolsius Connections.
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="space-y-2 pt-2">
                      <button
                        onClick={handleConfirmTerms}
                        disabled={!termsAgreed}
                        className={`w-full py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 ${
                          termsAgreed 
                            ? 'bg-[#6B1E1E] hover:bg-[#8B2020] text-white cursor-pointer active:scale-97' 
                            : 'bg-neutral-300 text-neutral-500 cursor-not-allowed opacity-60'
                        }`}
                        id="btn_terms_consent_confirm"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Akkoord & Doorgaan
                      </button>
                      
                      <button
                        onClick={handleDeclineTerms}
                        className="w-full py-2 bg-transparent text-[#6B1E1E]/60 hover:text-[#6B1E1E]/90 hover:underline text-[10px] font-bold text-center cursor-pointer transition-colors"
                        id="btn_terms_consent_decline"
                      >
                        Weigeren en terugkeren
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom App Navigation Bar */}
          {activeScreen >= 3 && (
            <div className="absolute bottom-0 left-0 right-0 h-18 bg-white/95 backdrop-blur-md border-t border-[#6B1E1E]/5 flex items-center justify-around px-2 z-40 shadow-lg">
              
              <button
                onClick={() => handleTabClick('home')}
                className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl focus:outline-none relative transition-all ${
                  activeTab === 'home' ? 'text-[#6B1E1E] scale-105' : 'text-[#6B1E1E]/50 hover:text-[#6B1E1E]/75'
                }`}
                id="tab_home"
              >
                <LayoutGrid className="w-5 h-5 transition-transform" />
                <span className="text-[8px] font-extrabold mt-0.5 tracking-tight">Home</span>
                {activeTab === 'home' && (
                  <span className="absolute bottom-0.5 w-1 h-1 bg-[#6B1E1E] rounded-full" />
                )}
              </button>

              <button
                onClick={() => handleTabClick('agenda')}
                className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl focus:outline-none relative transition-all ${
                  activeTab === 'agenda' ? 'text-[#6B1E1E] scale-105' : 'text-[#6B1E1E]/50 hover:text-[#6B1E1E]/75'
                }`}
                id="tab_agenda"
              >
                <Calendar className="w-5 h-5 transition-transform" />
                <span className="text-[8px] font-extrabold mt-0.5 tracking-tight">Agenda</span>
                {activeTab === 'agenda' && (
                  <span className="absolute bottom-0.5 w-1 h-1 bg-[#6B1E1E] rounded-full" />
                )}
              </button>

              <div className="relative -top-3">
                <button
                  onClick={() => handleTabClick('scan')}
                  className={`w-12 h-12 bg-[#6B1E1E] text-[#EDE0D0] hover:bg-[#8B2020] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl focus:outline-none transition-transform active:scale-95 ${
                    activeTab === 'scan' ? 'bg-[#8B2020] border-2 border-[#E8847A] scale-110' : ''
                  }`}
                  id="tab_scan_center"
                  title="Voeg kaars toe"
                >
                  <Plus className="w-6 h-6 stroke-[2.5]" />
                </button>
                {activeTab === 'scan' && (
                  <span className="absolute bottom-[-13px] left-1/2 -translate-x-1/2 w-1 h-1 bg-[#6B1E1E] rounded-full" />
                )}
              </div>

              <button
                onClick={() => handleTabClick('music')}
                className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl focus:outline-none relative transition-all ${
                  activeTab === 'music' ? 'text-[#6B1E1E] scale-105' : 'text-[#6B1E1E]/50 hover:text-[#6B1E1E]/75'
                }`}
                id="tab_music"
              >
                <Play className="w-5 h-5 transition-transform" />
                <span className="text-[8px] font-extrabold mt-0.5 tracking-tight">Muziek</span>
                {activeTab === 'music' && (
                  <span className="absolute bottom-0.5 w-1 h-1 bg-[#6B1E1E] rounded-full" />
                )}
              </button>

              <button
                onClick={() => handleTabClick('profile')}
                className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl focus:outline-none relative transition-all ${
                  activeTab === 'profile' ? 'text-[#6B1E1E] scale-105' : 'text-[#6B1E1E]/50 hover:text-[#6B1E1E]/75'
                }`}
                id="tab_profile"
              >
                <User className="w-5 h-5 transition-transform" />
                <span className="text-[8px] font-extrabold mt-0.5 tracking-tight">Profiel</span>
                {activeTab === 'profile' && (
                  <span className="absolute bottom-0.5 w-1 h-1 bg-[#6B1E1E] rounded-full" />
                )}
              </button>

            </div>
          )}

          {/* Phone Virtual Home bar */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-neutral-900 rounded-full z-45" />

        </div>

      </div>

      {/* RIGHT PANEL: Goals/Credits Preview (from Natural Tones Design HTML) */}
      {!pitchMode && (
        <div className="w-72 h-[550px] bg-white border border-[#6B1E1E]/10 rounded-[40px] p-8 shadow-xl hidden xl:flex flex-col justify-between scale-95 opacity-90 transition-all text-[#6B1E1E]">
          <div className="text-center">
            <h3 className="text-xs font-black uppercase tracking-wider mb-6">Je Goals</h3>
            <div className="relative flex items-center justify-center mb-8">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="56" stroke="#F5EDE3" strokeWidth="12" fill="none" />
                <circle 
                  cx="64" 
                  cy="64" 
                  r="56" 
                  stroke="#E8847A" 
                  strokeWidth="12" 
                  fill="none" 
                  strokeDasharray="351.8" 
                  strokeDashoffset={351.8 - (351.8 * (currentPercentage / 100))}
                  strokeLinecap="round" 
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black">{currentPercentage}%</span>
                <span className="text-[10px] opacity-40 font-bold">TOTAAL</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-[#F5EDE3] p-4 rounded-2xl">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold">Scan 20 vouchers</span>
                <span className="text-[10px] opacity-60 font-black">{scannedCount}/20</span>
              </div>
              <div className="w-full h-1.5 bg-[#6B1E1E]/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#6B1E1E] transition-all duration-300" 
                  style={{ width: `${Math.min((scannedCount / 20) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-[#F5EDE3] p-4 rounded-2xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold">Branduren</span>
                <span className="text-[10px] font-bold">🔥 60u</span>
              </div>
              <div className="flex gap-2 justify-center">
                 <div className="w-8 h-8 bg-[#6B1E1E] rounded-full flex items-center justify-center text-xs opacity-100">🔥</div>
                 <div className="w-8 h-8 bg-[#6B1E1E] rounded-full flex items-center justify-center text-xs opacity-60">🔥</div>
                 <div className="w-8 h-8 bg-[#6B1E1E]/20 rounded-full flex items-center justify-center text-xs">🔥</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Decorative Brand Label */}
      {!pitchMode && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none z-10 select-none">
          <div className="w-2.5 h-2.5 bg-[#6B1E1E] rounded-xs"></div>
          <span className="uppercase tracking-[0.3em] text-[10px] font-black opacity-40 text-[#6B1E1E]">Bolsius Connections Showcase</span>
        </div>
      )}

    </div>
  );
}
