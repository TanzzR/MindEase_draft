
export enum MoodType {
  HAPPY = 'Happy',
  CALM = 'Calm',
  ANXIOUS = 'Anxious',
  SAD = 'Sad',
  ANGRY = 'Angry',
  TIRED = 'Tired'
}

export enum EnergyLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface MoodEntry {
  id: string;
  date: string; // ISO String
  mood: MoodType;
  energy: EnergyLevel;
  activityDone?: string; 
}

export interface ReflectionEntry {
  id: string;
  date: string; // ISO String
  text: string;
}

export interface AppState {
  hasOnboarded: boolean;
  moodEntries: MoodEntry[];
  reflectionEntries: ReflectionEntry[];
}
