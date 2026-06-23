import { useState, useEffect, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Shuffle, SkipBack, Play, Pause, SkipForward, Repeat, Heart, Volume2, Flame, Sparkles, Disc } from 'lucide-react';

interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  url: string;
  duration: number; // in seconds
  lyrics?: string;
}

interface SeasonPlaylist {
  id: 'spring' | 'summer' | 'autumn' | 'winter';
  name: string;
  emoji: string;
  color: string;
  gradient: string;
  playlistName: string;
  tracks: MusicTrack[];
  ambientUrl: string;
  ambientName: string;
}

const seasonalPlaylists: SeasonPlaylist[] = [
  {
    id: 'spring',
    name: 'Lente 🌸',
    emoji: '🌸',
    color: '#E8847A',
    gradient: 'from-[#E8847A] via-[#F4B400] to-rose-300',
    playlistName: 'Lente Bries Top 50 🌸',
    ambientUrl: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav',
    ambientName: 'Lente Vogelgezang 🐦',
    tracks: [
      {
        id: 'sp1',
        title: 'Zachte Lucht & Lentebloesem 🌸',
        artist: 'Bolsius Pure Eco Acoustic',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        duration: 210,
        lyrics: `[Sfeer: Licht, helder en dromerig]\n\nDe fluistering van een milde lentedag.\nZachte harp-akkoorden zweven vederlicht door de ochtendlucht.\nDe lente brengt fijne vogelgeluiden en de zachtste tonen met zich mee.\nJe gedachten dromen weg naar een groene bloesemweide.\n\n[In de kamer: Een helder lichtgevoel en frisse energie]`
      },
      {
        id: 'sp2',
        title: 'Ochtenddauw & Fluitende Vogels 🐦',
        artist: 'Lentebries Duo',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        duration: 184,
        lyrics: `[Sfeer: Vederlichte fluit & reine akoestische gitaar]\n\nVoorzichtige zonnestralen verwarmen de dauwdruppels op het gras.\nEen serene fluitmelodie weeft door een minimalistisch getokkel.\nZo puur en luchtig als gewassen katoen.\nHelemaal opgeladen, ontspannen en vrij.\n\n[Luchtigheid ten top, voel de lente ontwaken]`
      },
      {
        id: 'sp3',
        title: 'Fluisterende Bloemblaadjes 🌱',
        artist: 'Therapeutische Natuurgolf',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        duration: 232,
        lyrics: `[Sfeer: Ultrakalme piano en zwevende klankschalen]\n\nEen uiterst rustige lente-meditatie.\nZonder zware beats, enkel reine en sprankelende resonanties.\nHet klinkt als het langzaam openen van pastelkleurige tulpen.\nMaak je hoofd leeg en adem rustig de frisse lucht in.\n\n[Gevoel: Frisse vrede in huis]`
      }
    ]
  },
  {
    id: 'summer',
    name: 'Zomer ☀️',
    emoji: '☀️',
    color: '#F4B400',
    gradient: 'from-[#F4B400] via-amber-400 to-[#E8847A]',
    playlistName: 'Zomerse Gloed Hits ☀️',
    ambientUrl: 'https://assets.mixkit.co/active_storage/sfx/2513/2513-84.wav',
    ambientName: 'Zomerse Strandoceaan 🌊',
    tracks: [
      {
        id: 'sm1',
        title: 'Zinderende Zomerbries & Marimba 🌊',
        artist: 'Bolsius Tropical Chill',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        duration: 221,
        lyrics: `[Zinderende Zomerbries]\n\nEen vrolijk, warm zomerritme dat je kamer een actieve zonnegloed geeft!\nDe marimba zingt met een opgewekt, helder en sprankelend accent.\nDenk aan verfrissend water, zacht strandzand en een helderblauwe lucht.\nJe humeur stijgt direct door dit optimistische ritme.\n\n[Sfeer: Opgewekt, versterkend en zonnig]`
      },
      {
        id: 'sm2',
        title: 'Zonsondergang op de Duinen 🌅',
        artist: 'Sunny Coast Trio',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
        duration: 205,
        lyrics: `[Acoustic Beach Ride]\n\nUplifting akoestische gitaren wekken herinneringen aan eindeloze zomerdagen.\nEen warme, ritmische percussie drijft de melodie voort.\nNet als de laatste zonnestralen die in de warme zee zakken.\nDynamisch en vol geluk.\n\n[Gevoel: Pure zomersfeer en ontspanning]`
      },
      {
        id: 'sm3',
        title: 'Zomeravond Kampvuurgloed 🔥',
        artist: 'Summer Coast Moods',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
        duration: 178,
        lyrics: `[Sfeer: Zwoele synthesizer lounge beat]\n\nDe zwoele avondwind blaast zachtjes door het raam.\nOpwekkende, lichte akkoorden bootsen de dansende flakkerende vlammen na.\nDe branding van de strandoceaan ruist ritmisch mee.\nDe ultieme loungevibe voor een zomerse vlam.\n\n[Energie niveau: Zacht pulserend en gezellig]`
      }
    ]
  },
  {
    id: 'autumn',
    name: 'Herfst 🍂',
    emoji: '🍂',
    color: '#8B2020',
    gradient: 'from-[#8B2020] via-[#6B1E1E] to-amber-600',
    playlistName: 'Herfstige Cozy Vlam 🍂',
    ambientUrl: 'https://assets.mixkit.co/active_storage/sfx/2533/2533-84.wav',
    ambientName: 'Knusse Herfstregen 🌧️',
    tracks: [
      {
        id: 'au1',
        title: 'Knisperend Bladergoud & Diepe Cello 🍂',
        artist: 'Bolsius Amber Strings',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
        duration: 212,
        lyrics: `[Sfeer: Cinematic, vol, warm en diep]\n\nEen prachtig vol klanktapijt met rijke, diepe cello-akkoorden.\nHet vult de kamer met een intense, melancholische en troostende passie.\nLaat de koude herfstwind buiten maar razen;\nbinnen ben je veilig omgeven door de warmte van deze grootse melodie.\n\n[Warmte factor: Maximaal gevuld en robuust]`
      },
      {
        id: 'au2',
        title: 'Kruidige Kaneelthee & Warmte ☕',
        artist: 'Cinnamon String Quartet',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
        duration: 282,
        lyrics: `[Sfeer: Weelderige strijkers en volle pianolijnen]\n\nEen diepe en volle herfst-melodie die de zintuigen prikkelt.\nLangzame, rijke piano-akkoorden resoneren heerlijk warm door de ruimte.\nHet roept de sfeer op van hete specerijenthee, kaneelstokjes en knusse sfeerkaarsen.\n\n[Uiterst comfortabel en diep ontspannend voor de avond]`
      },
      {
        id: 'au3',
        title: 'Regendruppels op de Ruiten 🌧️',
        artist: 'Spiced Pumpkin Ensemble',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
        duration: 228,
        lyrics: `[Sfeer: Houtblazers en troostende bastonen]\n\nZacht tikkende regendruppels vormen een ritme samen met herfstige bastonen.\nHoutblazers brengen een rijke, aardse gloed in je huis.\nEen fantastisch gevoel van geborgenheid, perfect passend bij een Bolsius vlam.\n\n[Gevoel: Knus, loom en gerustgesteld]`
      }
    ]
  },
  {
    id: 'winter',
    name: 'Winter ❄️',
    emoji: '❄️',
    color: '#4285F4',
    gradient: 'from-blue-600 via-[#6B1E1E] to-indigo-100',
    playlistName: 'Winter Warmte Cozy ❄️',
    ambientUrl: 'https://assets.mixkit.co/active_storage/sfx/2432/2432-84.wav',
    ambientName: 'Knapperend Houtvuur 🔥',
    tracks: [
      {
        id: 'wt1',
        title: 'Sneeuwvlokken & Diepe Haardpiano ❄️',
        artist: 'Bolsius Fireside Solace',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
        duration: 218,
        lyrics: `[Sfeer: Uiterst diepe, trage piano-noten en warme pads]\n\nDe diepste, volste piano-akkoorden die een koude winteravond direct verwarmen.\nEen zware, troostende pianolijst laat de sneeuwvlokken zacht smelten op het glas.\nHet voelt als een dikke, zachte wollen deken en de gloeiende as van een haardvuur.\n\n[Vollere geluiden van winterse geborgenheid]`
      },
      {
        id: 'wt2',
        title: 'Knusse Wintergloed & Fluweel 🔥',
        artist: 'Warm Vanilla Resonance',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
        duration: 254,
        lyrics: `[Sfeer: Weelderige hoorns en warme dichte violen]\n\nEen fluweelzachte, uiterst volle soundscape gecreëerd door zachte koperblazers.\nBrengt een rijke sfeer van diepgaande winterse gezelligheid in de kamer.\nVolle harmonieën die de harten verwarmen.\n\n[Gezellig, groots en weldadig warm]`
      },
      {
        id: 'wt3',
        title: 'Magische Midwinternacht 🕯️',
        artist: 'Fireside Guitar Quartet',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
        duration: 195,
        lyrics: `[Sfeer: Rijke akoestische gitaar met diepe, dragende orgelpads]\n\nLage, volle bastonen gemengd met een dragende, troostvolle gitaarsolo.\nEen eerbetoon aan de gezelligste, langste winteravonden.\nVerlicht door de pure gloed van hoop en brandende rust.\n\n[Liefdevol, diepgevuld en sfeervol]`
      }
    ]
  }
];

export default function MusicScreen() {
  const [activeSeason, setActiveSeason] = useState<SeasonPlaylist>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('current_active_season');
      const found = seasonalPlaylists.find(s => s.id === saved);
      if (found) return found;
    }
    return seasonalPlaylists[2]; // Default to herfst!
  });
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(312);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isRepeat, setIsRepeat] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.8);
  const [activeTab, setActiveTab] = useState<'playlist' | 'lyrics'>('playlist');

  const [ambientVolume, setAmbientVolume] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ambient_sound_volume');
      return saved ? parseFloat(saved) : 0.40;
    }
    return 0.40;
  });
  const [isAmbientPlaying, setIsAmbientPlaying] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('is_ambient_sound_enabled') !== 'false';
    }
    return true;
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);

  const activeTrack = activeSeason.tracks[currentTrackIndex] || activeSeason.tracks[0];

  // Initialize and play ambient audio based on activeSeason and play status
  useEffect(() => {
    if (ambientAudioRef.current) {
      ambientAudioRef.current.pause();
    }

    const ambient = new Audio(activeSeason.ambientUrl);
    ambient.loop = true;
    ambient.volume = isAmbientPlaying ? ambientVolume : 0;
    ambientAudioRef.current = ambient;

    if (isAmbientPlaying && isPlaying) {
      ambient.play().catch(e => {
        console.log('Ambient audio play deferred: ', e);
      });
    }

    return () => {
      ambient.pause();
    };
  }, [activeSeason.ambientUrl]);

  // Sync ambient play with overall isPlaying state & toggle switch
  useEffect(() => {
    if (ambientAudioRef.current) {
      if (isAmbientPlaying && isPlaying) {
        ambientAudioRef.current.volume = ambientVolume;
        ambientAudioRef.current.play().catch(e => {
          console.log('Ambient play error: ', e);
        });
      } else {
        ambientAudioRef.current.pause();
      }
    }
  }, [isAmbientPlaying, isPlaying]);

  // Sync volume adjustments for ambient sound
  useEffect(() => {
    if (ambientAudioRef.current) {
      ambientAudioRef.current.volume = isAmbientPlaying ? ambientVolume : 0;
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('ambient_sound_volume', ambientVolume.toString());
      localStorage.setItem('is_ambient_sound_enabled', isAmbientPlaying.toString());
    }
  }, [ambientVolume, isAmbientPlaying]);

  // Initialize and configure Audio element
  useEffect(() => {
    const audio = new Audio(activeTrack.url);
    audio.volume = volume;
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setCurrentTime(Math.round(audio.currentTime));
    };

    const handleLoadedMetadata = () => {
      setDuration(Math.round(audio.duration || activeTrack.duration));
    };

    const handleEnded = () => {
      if (isRepeat) {
        audio.currentTime = 0;
        audio.play().catch(e => console.log('Audio loop error: ', e));
      } else {
        handleNextTrack();
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    // If already marked as playing, start
    if (isPlaying) {
      audio.play().catch(e => {
        console.log('Autoplay blocked by standard gesture security: ', e);
        setIsPlaying(false);
      });
    }

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [activeTrack]);

  // Adjust playback state on playing toggle
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.log('Playback error on play toggle: ', e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  // Adjust volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleProgressClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newPercentage = clickX / width;
    const newTime = Math.round(newPercentage * duration);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handlePrevTrack = () => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * activeSeason.tracks.length);
      setCurrentTrackIndex(randomIndex);
    } else {
      setCurrentTrackIndex((prev) => (prev === 0 ? activeSeason.tracks.length - 1 : prev - 1));
    }
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleNextTrack = () => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * activeSeason.tracks.length);
      setCurrentTrackIndex(randomIndex);
    } else {
      setCurrentTrackIndex((prev) => (prev === activeSeason.tracks.length - 1 ? 0 : prev + 1));
    }
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const selectSeasonPlaylist = (season: SeasonPlaylist) => {
    setActiveSeason(season);
    if (typeof window !== 'undefined') {
      localStorage.setItem('current_active_season', season.id);
    }
    setCurrentTrackIndex(0);
    setCurrentTime(0);
    setIsPlaying(true);
    setIsLiked(false);
  };

  const selectIndividualTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] p-4.5 justify-between select-none pb-22 text-[#6B1E1E]">
      
      {/* Top Header Label info */}
      <div className="text-center pt-0.5 shrink-0">
        <span className="text-[9px] uppercase tracking-widest text-[#6B1E1E]/50 font-black flex items-center justify-center gap-1">
          <Sparkles className="w-3 h-3 text-[#E8847A]" />
          Seizoensgebonden Spotify Playlists
        </span>
        <h2 className="text-sm font-black text-[#6B1E1E] mt-0.5 animate-pulse">
          {activeSeason.playlistName}
        </h2>
      </div>

      {/* Season Selection Row Toggle pills */}
      <div className="my-1.5 shrink-0">
        <div className="bg-[#EDE0D0]/50 p-1 rounded-2xl border border-[#6B1E1E]/10 flex gap-1 justify-between shadow-inner">
          {seasonalPlaylists.map((season) => {
            const isSelected = activeSeason.id === season.id;
            return (
              <button
                key={season.id}
                onClick={() => selectSeasonPlaylist(season)}
                className={`flex-1 py-1.5 px-1 text-[9.5px] font-black rounded-xl transition-all uppercase tracking-wider flex items-center justify-center gap-1 focus:outline-none ${
                  isSelected 
                    ? 'bg-[#6B1E1E] text-white shadow-md scale-[1.03]' 
                    : 'text-[#6B1E1E] hover:bg-[#EDE0D0]/90 bg-transparent'
                }`}
                style={{
                  borderLeft: isSelected ? `2.5px solid ${season.color}` : 'none'
                }}
                id={`btn_season_playlist_${season.id}`}
              >
                <span>{season.emoji}</span>
                <span>{season.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Album Cover & Vinyl Record Display (Flex-Horizontal for space) */}
      <div className="my-1 py-1 px-2.5 bg-white/30 border border-[#6B1E1E]/5 rounded-2xl flex items-center gap-4 shrink-0 shadow-xs relative">
        <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
          
          {/* Animated dynamic background glow based on active season's color */}
          <div 
            className="absolute inset-0 rounded-full blur-xl opacity-30 transition-all duration-500"
            style={{ backgroundColor: activeSeason.color }}
          />

          {/* Album Vinyl shape wrapper */}
          <motion.div 
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
            className="w-24 h-24 rounded-full bg-neutral-950 border-6 border-neutral-900 flex items-center justify-center shadow-md relative shrink-0"
          >
            {/* Vinyl record grooves lines */}
            <div className="absolute inset-1 border border-neutral-800/40 rounded-full" />
            <div className="absolute inset-3 border border-neutral-800/40 rounded-full" />
            <div className="absolute inset-6 border border-neutral-800/40 rounded-full" />
            <div className="absolute inset-9 border border-neutral-800/40 rounded-full" />
            
            {/* Center Sticker dynamically themed */}
            <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${activeSeason.gradient} flex flex-col items-center justify-center border-2 border-neutral-950 z-10 text-white relative shadow-md`}>
              <Flame className="w-3 h-3 text-white animate-bounce" />
              <span className="text-[5px] font-black uppercase text-center text-white/95 leading-none">
                {activeSeason.name.split(' ')[0]}
              </span>
            </div>

            {/* Little center spindle hole */}
            <div className="absolute w-1.5 h-1.5 bg-white rounded-full z-20 shadow-inner" />
          </motion.div>
        </div>

        {/* Floating audio bars representing playing status */}
        <div className="flex-1 min-w-0 pr-1 text-left space-y-1">
          <span className="inline-block px-1.5 py-0.5 bg-[#6B1E1E]/5 text-[#6B1E1E] text-[7.5px] font-black tracking-widest uppercase rounded">
            Nu Afspelen
          </span>
          <h3 className="font-extrabold text-[#6B1E1E] text-xs leading-snug truncate">
            {activeTrack.title}
          </h3>
          <p className="text-[10px] text-[#6B1E1E]/60 font-bold flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeSeason.color }} />
            {activeTrack.artist}
          </p>
          
          {/* Animated Audio Equalizer Visualizer */}
          {isPlaying && (
            <div className="flex items-end gap-0.5 h-3.5 pt-1">
              {[0.4, 0.9, 0.5, 0.7, 1.0, 0.6, 0.8, 0.5, 0.7].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [`${h * 20}%`, `${h * 100}%`, `${h * 20}%`] }}
                  transition={{ repeat: Infinity, duration: 0.6 + i * 0.08, ease: 'easeInOut' }}
                  className="w-0.5 rounded-xs"
                  style={{ backgroundColor: activeSeason.color }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Tabs For Playlist & Lyrics */}
      <div className="my-1 shrink-0 text-left">
        <div className="flex border-b border-[#6B1E1E]/10 mb-2 gap-4">
          <button
            onClick={() => setActiveTab('playlist')}
            className={`pb-1 text-[10px] font-black uppercase tracking-wider transition-all focus:outline-none cursor-pointer ${
              activeTab === 'playlist' 
                ? 'text-[#6B1E1E] border-b-2 border-[#6B1E1E]' 
                : 'text-[#6B1E1E]/40 hover:text-[#6B1E1E]/60'
            }`}
          >
            Afspeellijst ({activeSeason.tracks.length})
          </button>
          <button
            onClick={() => setActiveTab('lyrics')}
            className={`pb-1 text-[10px] font-black uppercase tracking-wider transition-all focus:outline-none cursor-pointer flex items-center gap-1 ${
              activeTab === 'lyrics' 
                ? 'text-[#6B1E1E] border-b-2 border-[#6B1E1E]' 
                : 'text-[#6B1E1E]/40 hover:text-[#6B1E1E]/60'
            }`}
          >
            Liedtekst 🎤
          </button>
        </div>

        {activeTab === 'playlist' ? (
          <div className="bg-white/40 border border-[#6B1E1E]/10 rounded-2xl p-1.5 space-y-1">
            {activeSeason.tracks.map((track, idx) => {
              const isCurrent = idx === currentTrackIndex;
              return (
                <div
                  key={track.id}
                  onClick={() => selectIndividualTrack(idx)}
                  className={`flex items-center justify-between p-2 rounded-xl transition-all cursor-pointer ${
                    isCurrent 
                      ? 'bg-white border border-[#E8847A]/30 shadow-xs' 
                      : 'hover:bg-white/50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${isCurrent ? 'bg-[#6B1E1E] text-white' : 'bg-[#EDE0D0] text-[#6B1E1E]/60'}`}>
                      {isCurrent && isPlaying ? (
                        <Disc className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Music className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-[10.5px] font-extrabold truncate ${isCurrent ? 'text-[#6B1E1E]' : 'text-[#6B1E1E]/80'}`}>
                        {track.title}
                      </p>
                      <p className="text-[8.5px] text-[#6B1E1E]/50 font-bold truncate">
                        {track.artist}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isCurrent && isPlaying && (
                      <span className="text-[7px] font-black bg-[#E8847A] text-white px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse">
                        Live
                      </span>
                    )}
                    <span className="text-[9px] font-mono text-[#6B1E1E]/40 font-bold">
                      {formatTime(track.duration)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div 
            className="rounded-2xl p-3.5 space-y-2 border text-[#6B1E1E] max-h-48 overflow-y-auto custom-scrollbar text-center shadow-inner relative bg-white/40 border-[#6B1E1E]/10"
          >
            <p className="text-[9px] font-black uppercase tracking-widest opacity-60">
              🎵 {activeTrack.artist} - {activeTrack.title}
            </p>
            <div className="text-[11px] font-bold leading-relaxed whitespace-pre-line py-2 text-[#6B1E1E]/90">
              {activeTrack.lyrics || "Geen liedtekst beschikbaar voor dit nummer."}
            </div>
          </div>
        )}
      </div>

      {/* Track progress details & slide bar */}
      <div className="space-y-1 my-1 shrink-0">
        {/* Audio Progress tracker */}
        <div className="space-y-1 pb-1">
          <div 
            onClick={handleProgressClick}
            className="h-2 w-full bg-[#EDE0D0] hover:bg-[#EDE0D0]/80 rounded-full overflow-hidden relative cursor-pointer"
          >
            <div 
              className="h-full rounded-full transition-all duration-300" 
              style={{ 
                width: `${(currentTime / duration) * 100}%`,
                backgroundColor: activeSeason.color
              }}
            />
            {/* Knob thumb container */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border rounded-full shadow-sm"
              style={{ 
                left: `calc(${(currentTime / duration) * 100}% - 6px)`,
                borderColor: activeSeason.color
              }}
            />
          </div>

          <div className="flex justify-between text-[9px] font-bold text-[#6B1E1E]/50">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      {/* Player controllers bar */}
      <div className="flex items-center justify-between px-1 shrink-0 my-1">
        
        {/* Shuffle */}
        <button 
          onClick={() => setIsShuffle(!isShuffle)}
          className={`p-2 rounded-full transition-colors ${isShuffle ? 'text-[#E8847A]' : 'text-[#6B1E1E]/30'}`}
          id="btn_player_shuffle"
          title="Shuffle afkorting"
        >
          <Shuffle className="w-4 h-4" />
        </button>

        {/* Previous */}
        <button 
          onClick={handlePrevTrack}
          className="p-2 rounded-full hover:bg-white/40 text-[#6B1E1E] transition-all"
          id="btn_player_prev"
        >
          <SkipBack className="w-5 h-5 fill-current" />
        </button>

        {/* Large Play/Pause disk toggle */}
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 bg-[#6B1E1E] text-white hover:bg-[#8B2020] rounded-full flex items-center justify-center shadow-md shadow-[#6B1E1E]/15 focus:outline-none transition-transform active:scale-95"
          id="btn_player_play"
          title={isPlaying ? "Pauzeren" : "Afspelen"}
        >
          {isPlaying ? (
            <Pause className="w-4.5 h-4.5 fill-current" />
          ) : (
            <Play className="w-4.5 h-4.5 fill-current ml-0.5" />
          )}
        </button>

        {/* Next */}
        <button 
          onClick={handleNextTrack}
          className="p-2 rounded-full hover:bg-white/40 text-[#6B1E1E] transition-all"
          id="btn_player_next"
        >
          <SkipForward className="w-5 h-5 fill-current" />
        </button>

        {/* Repeat toggle */}
        <button 
          onClick={() => setIsRepeat(!isRepeat)}
          className={`p-2 rounded-full transition-colors ${isRepeat ? 'text-[#E8847A]' : 'text-[#6B1E1E]/30'}`}
          id="btn_player_repeat"
          title="Herhalen"
        >
          <Repeat className="w-4 h-4" />
        </button>

      </div>

      {/* Volume slider control */}
      <div className="flex items-center gap-2 px-3 pt-1 text-[#6B1E1E]/55 shrink-0">
        <Volume2 className="w-3.5 h-3.5 select-none" />
        <input 
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-[#6B1E1E] bg-[#EDE0D0]"
          style={{
            backgroundImage: `linear-gradient(to right, ${activeSeason.color} 0%, ${activeSeason.color} ${volume * 100}%, #EDE0D0 ${volume * 100}%, #EDE0D0 100%)`
          }}
        />
        <span className="text-[8px] font-mono font-bold w-6 text-right">
          {Math.round(volume * 100)}%
        </span>
      </div>

      {/* Bolsius Sfeerversterker: Geluidsmixer */}
      <div className="bg-[#FFF8EE] border-2 border-[#6B1E1E] rounded-2xl p-4 mt-3.5 shrink-0 text-left space-y-3 relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8847A]/20 rounded-full blur-md pointer-events-none" />
        <div className="flex items-center justify-between border-b border-[#6B1E1E]/15 pb-2">
          <div className="flex items-center gap-2.5">
            <div className="bg-[#6B1E1E] text-[#FFF9F2] p-1.5 rounded-lg shadow-sm">
              <Flame className="w-4.5 h-4.5 text-orange-400 animate-pulse" />
            </div>
            <h4 className="text-sm font-black uppercase text-[#6B1E1E] tracking-wide">
              Bolsius Sfeerversterker 🕯️
            </h4>
          </div>
          
          {/* Active play status pill or switcher toggle */}
          <button
            onClick={() => setIsAmbientPlaying(!isAmbientPlaying)}
            className={`px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase transition-all flex items-center gap-1 focus:outline-none cursor-pointer shadow-sm ${
              isAmbientPlaying 
                ? 'bg-[#E8847A] text-white border border-[#E8847A] hover:bg-[#d8746a]' 
                : 'bg-[#EDE0D0] text-[#6B1E1E] border border-[#6B1E1E]/20 hover:bg-[#e4d5c4]'
            }`}
            id="toggle_ambient_sound"
          >
            <span>{isAmbientPlaying ? 'AAN' : 'UIT'}</span>
          </button>
        </div>

        <p className="text-[11px] text-[#6B1E1E] font-medium leading-relaxed">
          Mix een sfeervol omgevingsgeluid dat reageert op je gekozen seizoen om je brand-ervaring compleet te maken.
        </p>

        <div className="flex items-center justify-between pt-1 bg-[#FFFDFC] p-2.5 rounded-xl border border-[#6B1E1E]/15 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="text-lg select-none filter drop-shadow-xs" style={{ color: activeSeason.color }}>
              {activeSeason.emoji}
            </span>
            <div>
              <span className="text-[9px] font-black uppercase text-[#6B1E1E]/60 tracking-wider block leading-none mb-0.5">Actief Sfeergeluid</span>
              <span className="block text-[11px] font-black text-[#6B1E1E] leading-tight">{activeSeason.ambientName}</span>
            </div>
          </div>
          
          {/* Micro pulsing visual waves */}
          {isAmbientPlaying && isPlaying && (
            <div className="flex items-center gap-1 h-3.5 pr-1">
              {[0.4, 0.8, 0.5, 0.9, 0.6].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ scaleY: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 0.4 + i * 0.1, ease: 'easeInOut' }}
                  className="w-[3px] h-3.5 origin-center rounded-xs"
                  style={{ backgroundColor: activeSeason.color }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Ambient volume slider */}
        {isAmbientPlaying && (
          <div className="flex items-center gap-2.5 pt-1 text-[#6B1E1E]">
            <span className="text-[9px] font-black uppercase text-[#6B1E1E]/70 tracking-widest shrink-0">MIX GEWICHT:</span>
            <input 
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={ambientVolume}
              onChange={(e) => setAmbientVolume(parseFloat(e.target.value))}
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-[#6B1E1E] bg-[#EDE0D0]"
              style={{
                backgroundImage: `linear-gradient(to right, ${activeSeason.color} 0%, ${activeSeason.color} ${ambientVolume * 100}%, #EDE0D0 ${ambientVolume * 100}%, #EDE0D0 100%)`
              }}
              title="Ambient Volume"
            />
            <span className="text-[10px] font-mono font-black w-7 text-right">
              {Math.round(ambientVolume * 100)}%
            </span>
          </div>
        )}
      </div>

    </div>
  );
}
