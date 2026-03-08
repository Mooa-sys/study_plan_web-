export interface LearningRoadmap {
  id: string;
  title: string;
  description: string;
  totalWeeks: number;
  phases: LearningPhase[];
}

export interface LearningPhase {
  id: string;
  title: string;
  description: string;
  weekRange: string;
  duration: number;
  objectives: string[];
  tasks: LearningTask[];
  resources: Resource[];
  isLocked: boolean;
  prerequisites: string[];
}

export interface LearningTask {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  difficulty: 'easy' | 'medium' | 'hard';
  completionCriteria: string[];
  aiGuidelines: string[];
  deliverables: string[];
  isCompleted: boolean;
  completedAt?: Date;
  notes: string;
  resources: Resource[];
}

export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'template' | 'tool';
  url: string;
  description: string;
  duration?: string;
  phaseId: string;
}

export interface UserProgress {
  userId: string;
  roadmapId: string;
  currentPhaseId: string;
  totalProgress: number;
  streakDays: number;
  lastStudyDate: Date; // ISO string in storage, Date object in runtime
  totalStudyHours: number;
  totalStudyMinutes: number;
  todayStudyMinutes: number;
  completedTasks: string[];
  achievements: Achievement[];
  dailyGoal: number;
  weeklyGoal: number;
  studySessions: StudySession[];
  isTimerRunning: boolean;
  currentSessionStartTime?: Date; // ISO string in storage
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date; // ISO string in storage
  category: 'milestone' | 'consistency' | 'speed' | 'mastery' | 'time';
}

export interface StudySession {
  id: string;
  taskId?: string;
  startTime: Date; // ISO string
  endTime: Date; // ISO string
  duration: number; // in seconds
  notes: string;
  phaseId?: string;
  type: 'task' | 'free';
}

export interface LocalStorageData {
  version: string;
  timestamp: number;
  userProgress: UserProgress;
  taskNotes: Record<string, string>;
  preferences: UserPreferences;
  timerState: TimerState;
}

export interface TimerState {
  isRunning: boolean;
  startTime: Date | null;
  currentDuration: number; // in seconds
  sessionType: 'task' | 'free';
  taskId?: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  language: 'zh-CN';
  notifications: boolean;
  dailyGoal: number;
  autoSave: boolean;
}
