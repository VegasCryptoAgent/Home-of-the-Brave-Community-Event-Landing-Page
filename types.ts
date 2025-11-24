export interface Activity {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface EventConfig {
  date: string;
  time: string;
  location: string;
  website: string;
}