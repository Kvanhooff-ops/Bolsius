import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, ChevronLeft, ChevronRight, Clock, MapPin, Users, Flame } from 'lucide-react';
import { DailyEvents } from '../types';

export default function CalendarScreen() {
  const [selectedDay, setSelectedDay] = useState<number | null>(1);

  // Month configurations: July 2026!
  // July 1st, 2026 is a Wednesday.
  // We'll map weekdays starting from Monday.
  const weekDays = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'];
  
  // Wednesday is July 1st. In our grid starting with Monday, we need 2 empty slots (Ma, Di is empty).
  const blankDaysCount = 2;
  const daysInJuly = 31;

  // Let's create an array representing the calendar days
  const calendarDays: (number | null)[] = [
    ...Array(blankDaysCount).fill(null),
    ...Array.from({ length: daysInJuly }, (_, i) => i + 1)
  ];

  // Map of events matching July 1st and July 24th
  const dayEventsList: Record<number, DailyEvents> = {
    1: {
      dayName: 'Woensdag 1 Juli',
      dayNumber: 1,
      events: [
        {
          id: 'ev_1_1',
          title: 'Assessment Case 6',
          time: '11:45 - 12:45',
          location: 'Bolsius Innovation Lab'
        },
        {
          id: 'ev_1_2',
          title: 'Deadline work',
          time: '12:00',
          location: 'Online Inleveren'
        }
      ]
    },
    24: {
      dayName: 'Vrijdag 24 Juli',
      dayNumber: 24,
      events: [
        {
          id: 'ev_24_1',
          title: 'Start girls trip ✈️',
          time: 'Hele dag',
          location: 'Malaga, Spanje',
          avatars: [
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=60', // Lotte
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=60', // Sanne
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=60'  // Julia (me)
          ]
        }
      ]
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F5EDE3] overflow-y-auto custom-scrollbar select-none pb-22">
      
      {/* Month Header Banner */}
      <div className="bg-[#6B1E1E] text-white p-4 pt-6 pb-5 rounded-b-[32px] shadow-md shrink-0">
        
        <div className="flex items-center justify-between mb-4">
          <button className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/50">
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          
          <div className="flex items-center gap-1.5 font-black text-base text-center">
            <Calendar className="w-4.5 h-4.5 text-[#E8847A]" />
            <span>Juli 2026</span>
          </div>

          <button className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/50">
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Calendar Weekdays */}
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-[#E8847A] uppercase tracking-wider mb-2">
          {weekDays.map(day => (
            <div key={day}>{day}</div>
          ))}
        </div>

        {/* July Days Grid */}
        <div className="grid grid-cols-7 gap-y-2 gap-x-1 text-center">
          {calendarDays.map((day, idx) => {
            if (day === null) return <div key={`blank-${idx}`} className="py-1" />;

            const hasEvents = !!dayEventsList[day];
            const isSelected = selectedDay === day;

            return (
              <button
                key={`day-${day}`}
                onClick={() => setSelectedDay(day)}
                className={`py-1 text-xs font-black rounded-lg transition-all focus:outline-none relative flex flex-col items-center justify-center ${
                  isSelected 
                    ? 'bg-[#E8847A] text-[#6B1E1E] scale-110 shadow-sm' 
                    : hasEvents 
                    ? 'bg-[#8B2020] text-white border border-[#E8847A]/30' 
                    : 'hover:bg-white/10 text-white/90'
                }`}
                id={`btn_calendar_day_${day}`}
              >
                <span>{day}</span>
                {/* Event tiny dot indicator */}
                {hasEvents && !isSelected && (
                  <span className="absolute bottom-0 w-1 h-1 bg-[#E8847A] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

      </div>

      {/* Events listing underneath */}
      <div className="p-4 space-y-4">
        
        {/* Toggle day review message */}
        <div className="flex items-center justify-between pl-1">
          <h3 className="text-xs font-black tracking-wide text-[#6B1E1E] uppercase">
            {selectedDay && dayEventsList[selectedDay] 
              ? dayEventsList[selectedDay].dayName 
              : selectedDay 
              ? `Agenda op ${selectedDay} Juli` 
              : 'Activiteiten'}
          </h3>
          <span className="text-[10px] font-bold text-[#6B1E1E]/50">Juli 2026</span>
        </div>

        {/* Selected Day events listing */}
        {selectedDay && dayEventsList[selectedDay] ? (
          <div className="space-y-3">
            {dayEventsList[selectedDay].events.map((event) => (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-4 rounded-2xl border border-[#6B1E1E]/10 space-y-2.5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <h4 className="font-extrabold text-sm text-[#6B1E1E] leading-tight max-w-[80%]">
                    {event.title}
                  </h4>
                  <span className="p-1 rounded-md bg-[#6B1E1E]/5 text-[#6B1E1E]">
                    <Flame className="w-4 h-4 text-[#8B2020]" />
                  </span>
                </div>

                {/* Event timings and locations */}
                <div className="space-y-1.5 text-[11px] font-bold text-[#6B1E1E]/70">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#E8847A]" />
                    <span>{event.time}</span>
                  </div>
                  {event.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#E8847A]" />
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>

                {/* Event Avatars row if trip */}
                {event.avatars && (
                  <div className="pt-2 border-t border-[#6B1E1E]/5 flex items-center gap-2">
                    <span className="text-[9px] font-bold text-[#6B1E1E]/50">Meegaande vriendinnen:</span>
                    <div className="flex -space-x-2">
                      {event.avatars.map((avatar, urlIdx) => (
                        <div key={urlIdx} className="w-6 h-6 rounded-full border border-white overflow-hidden bg-neutral-200">
                          <img src={avatar} alt="Vriendin" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          /* General events directory overview */
          <div className="space-y-3">
            <p className="text-xs text-center text-[#6B1E1E]/50 italic p-4">
              Geen geplande afspraken op deze dag. Selecteer 1 of 24 Juli om de specifieke event details te zien!
            </p>

            <div className="bg-[#EDE0D0]/30 p-4 rounded-2xl border border-dashed border-[#6B1E1E]/15 space-y-2">
              <span className="text-[10px] font-extrabold text-[#6B1E1E]/60 uppercase tracking-wide block">Overzicht van evenementen in Juli:</span>
              <ul className="space-y-2 text-[11px] font-bold text-[#6B1E1E]">
                <li className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-[#6B1E1E]/5 cursor-pointer" onClick={() => setSelectedDay(1)}>
                  <span>Wo 1 Juli - Assessment & Deadline</span>
                  <span className="text-xs text-[#E8847A]">Bekijk</span>
                </li>
                <li className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-[#6B1E1E]/5 cursor-pointer" onClick={() => setSelectedDay(24)}>
                  <span>Vr 24 Juli - Start girls trip Malaga</span>
                  <span className="text-xs text-[#E8847A]">Bekijk</span>
                </li>
              </ul>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
