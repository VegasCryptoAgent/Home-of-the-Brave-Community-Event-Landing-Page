import { Activity, EventConfig } from './types';

export const EVENT_DETAILS: EventConfig = {
  date: "November 30",
  time: "12:00 PM – 4:00 PM",
  location: "Downtown Container Park, Las Vegas",
  website: "www.homeofthebravetv.com"
};

export const ACTIVITIES: Activity[] = [
  {
    id: '1',
    title: 'HOTB Audition Tent',
    description: 'Showcase your talents and get discovered at our exclusive audition booth.',
    iconName: 'Mic'
  },
  {
    id: '2',
    title: 'Live Art & Music',
    description: 'Experience live performances and artistic demonstrations celebrating freedom.',
    iconName: 'Music'
  },
  {
    id: '3',
    title: 'Games & Giveaways',
    description: 'Fun for the whole family with exciting prizes and interactive games.',
    iconName: 'Gift'
  },
  {
    id: '4',
    title: 'Veteran Support',
    description: 'Dedicated resources and community connection for our heroes.',
    iconName: 'HeartHandshake'
  }
];

export const SYSTEM_INSTRUCTION = `
You are the "Patriot Bot", a helpful AI assistant for the "Home of the Brave" community celebration.
Event Details:
- Date: November 30
- Time: 12 PM to 4 PM
- Location: Downtown Container Park, Las Vegas.
- Hosts: Home of the Brave TV.
- Purpose: A community celebration for Veterans and Families.
- Activities: Audition tent, Live Art, Music, Games, Vendors, Giveaways.

Tone: Enthusiastic, patriotic, helpful, and polite.
Keep answers short and concise.
`;