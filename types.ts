export type TabId = 'home' | 'agenda' | 'scan' | 'music' | 'profile';

export type ScreenId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;

export interface Message {
  id: string;
  sender: 'me' | 'other';
  text: string;
  time: string;
  image?: string;
  candleTag?: boolean;
}

export interface ChatThread {
  id: string;
  name: string;
  avatar: string; // Initials or image url
  color: string;  // Hex color code for avatar background
  lastMessage: string;
  time: string;
  unreadCount: number;
  messages: Message[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  avatars?: string[];
  location?: string;
}

export interface DailyEvents {
  dayName: string;
  dayNumber: number;
  events: CalendarEvent[];
}
