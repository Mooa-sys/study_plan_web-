import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { 
  LearningRoadmap, 
  UserProgress, 
  TimerState, 
  Achievement, 
  LocalStorageData,
  StudySession 
} from '@/types';
import { initialRoadmap } from '@/data/roadmap';
import { progressService } from '@/services/storage';
import { achievementSystem } from '@/services/achievements';

interface AppContextType {
  roadmap: LearningRoadmap;
  userProgress: UserProgress;
  timerState: TimerState;
  
  completeTask: (taskId: string, notes?: string) => void;
  updateNotes: (taskId: string, notes: string) => void;
  setCurrentPhase: (phaseId: string) => void;
  unlockPhase: (phaseId: string) => void;
  
  startTimer: (type: 'task' | 'free', taskId?: string) => void;
  pauseTimer: () => void;
  stopTimer: () => void;
  
  getPhaseProgress: (phaseId: string) => number;
  getOverallProgress: () => number;
  getAvailableAchievements: () => Achievement[];
  
  resetProgress: () => void;
}

const defaultUserProgress: UserProgress = {
  userId: 'user-1',
  roadmapId: 'ai-fullstack-2024',
  currentPhaseId: 'phase-1',
  totalProgress: 0,
  streakDays: 0,
  lastStudyDate: new Date(),
  totalStudyHours: 0,
  totalStudyMinutes: 0,
  todayStudyMinutes: 0,
  completedTasks: [],
  achievements: [],
  dailyGoal: 120,
  weeklyGoal: 840,
  studySessions: [],
  isTimerRunning: false,
};

const defaultTimerState: TimerState = {
  isRunning: false,
  startTime: null,
  currentDuration: 0,
  sessionType: 'free',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [roadmap] = useState<LearningRoadmap>(initialRoadmap);
  const [userProgress, setUserProgress] = useState<UserProgress>(defaultUserProgress);
  const [timerState, setTimerState] = useState<TimerState>(defaultTimerState);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load initial data
  useEffect(() => {
    const loadedData = progressService.loadProgress();
    if (loadedData) {
      setUserProgress(loadedData.userProgress);
      // Restore timer state if needed, but usually we start with stopped timer
      // unless we want to persist running timer state across reloads (advanced)
      // For now, we just reset timer state on load to avoid sync issues
    }
  }, []);

  // Save data on change
  useEffect(() => {
    const data: LocalStorageData = {
      version: '1.0',
      timestamp: Date.now(),
      userProgress,
      taskNotes: {}, // We store notes in tasks directly or separate map, here simplify
      preferences: {
        theme: 'light',
        language: 'zh-CN',
        notifications: true,
        dailyGoal: 120,
        autoSave: true
      },
      timerState
    };
    progressService.saveProgress(data);
  }, [userProgress, timerState]);

  // Timer Logic
  const startTimer = useCallback((type: 'task' | 'free', taskId?: string) => {
    if (timerState.isRunning) return;
    
    setTimerState({
      isRunning: true,
      startTime: new Date(),
      currentDuration: timerState.currentDuration,
      sessionType: type,
      taskId
    });
    
    setUserProgress(prev => ({
      ...prev,
      isTimerRunning: true,
      currentSessionStartTime: new Date()
    }));
  }, [timerState.isRunning, timerState.currentDuration]);

  const pauseTimer = useCallback(() => {
    if (!timerState.isRunning) return;
    
    setTimerState(prev => ({
      ...prev,
      isRunning: false
    }));
    
    setUserProgress(prev => ({
      ...prev,
      isTimerRunning: false
    }));
  }, [timerState.isRunning]);

  const stopTimer = useCallback(() => {
    if (timerState.startTime) {
      // Create a session record
      const session: StudySession = {
        id: Date.now().toString(),
        taskId: timerState.taskId,
        startTime: timerState.startTime,
        endTime: new Date(),
        duration: timerState.currentDuration,
        notes: '',
        type: timerState.sessionType
      };
      
      setUserProgress(prev => {
        const newSessions = [...prev.studySessions, session];
        // Achievements check will happen in effect or explicitly here
        return {
          ...prev,
          studySessions: newSessions,
          isTimerRunning: false,
          currentSessionStartTime: undefined
        };
      });
    }

    setTimerState({
      isRunning: false,
      startTime: null,
      currentDuration: 0,
      sessionType: 'free',
      taskId: undefined
    });
  }, [timerState]);

  // Timer Tick Effect
  useEffect(() => {
    if (timerState.isRunning) {
      timerIntervalRef.current = setInterval(() => {
        setTimerState(prev => ({
          ...prev,
          currentDuration: prev.currentDuration + 1
        }));
        
        // Update user progress stats every minute to keep it safe
        // Or just update local state and sync to userProgress less frequently
        // Here we update userProgress totals every tick (1s) might be too much for storage
        // So we just update the timerState and rely on stopTimer to commit session
        // BUT, we want "todayStudyMinutes" to update in real-time.
        
        setUserProgress(prev => {
           return {
             ...prev,
             totalStudyMinutes: prev.totalStudyMinutes + (1/60), // float for precision
             todayStudyMinutes: prev.todayStudyMinutes + (1/60)
           };
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    }
    
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [timerState.isRunning]);

  // Achievement Check Effect
  useEffect(() => {
    const newAchievements = achievementSystem.checkAchievements(userProgress);
    if (newAchievements.length > 0) {
      setUserProgress(prev => ({
        ...prev,
        achievements: [...prev.achievements, ...newAchievements]
      }));
      // Optional: Show notification
      console.log('New Achievement Unlocked!', newAchievements);
    }
  }, [userProgress]);


  const completeTask = useCallback((taskId: string, _notes?: string) => {
    setUserProgress(prev => {
      if (prev.completedTasks.includes(taskId)) return prev;
      return {
        ...prev,
        completedTasks: [...prev.completedTasks, taskId]
      };
    });
    
    // Also update roadmap task status locally if needed, 
    // but we usually derive it from userProgress.completedTasks
  }, []);

  const updateNotes = useCallback((taskId: string, notes: string) => {
    // Save notes to localStorage or UserProgress
    // For now we assume UserProgress structure might need a better place for notes
    // In types, we have `taskNotes: Record<string, string>` in LocalStorageData
    // But let's put it in a separate state or merged into tasks
    console.log('Update notes for', taskId, notes);
  }, []);

  const setCurrentPhase = useCallback((phaseId: string) => {
    setUserProgress(prev => ({
      ...prev,
      currentPhaseId: phaseId
    }));
  }, []);

  const unlockPhase = useCallback((phaseId: string) => {
    // Logic to unlock phase (update roadmap state if needed, or just check prerequisites)
    console.log('Unlock phase', phaseId);
  }, []);

  const getPhaseProgress = useCallback((phaseId: string) => {
    const phase = roadmap.phases.find(p => p.id === phaseId);
    if (!phase) return 0;
    const totalTasks = phase.tasks.length;
    if (totalTasks === 0) return 0;
    const completedInPhase = phase.tasks.filter(t => userProgress.completedTasks.includes(t.id)).length;
    return Math.round((completedInPhase / totalTasks) * 100);
  }, [roadmap, userProgress.completedTasks]);

  const getOverallProgress = useCallback(() => {
    // Calculate based on all tasks
    let total = 0;
    let completed = 0;
    roadmap.phases.forEach(p => {
      total += p.tasks.length;
      completed += p.tasks.filter(t => userProgress.completedTasks.includes(t.id)).length;
    });
    if (total === 0) return 0;
    return Math.round((completed / total) * 100);
  }, [roadmap, userProgress.completedTasks]);

  const getAvailableAchievements = useCallback(() => {
    return achievementSystem.getAllAchievements();
  }, []);

  const resetProgress = useCallback(() => {
    if (confirm('Are you sure you want to reset all progress?')) {
      setUserProgress(defaultUserProgress);
      setTimerState(defaultTimerState);
      localStorage.removeItem('ai-fullstack-roadmap-progress');
    }
  }, []);

  return (
    <AppContext.Provider value={{
      roadmap,
      userProgress,
      timerState,
      completeTask,
      updateNotes,
      setCurrentPhase,
      unlockPhase,
      startTimer,
      pauseTimer,
      stopTimer,
      getPhaseProgress,
      getOverallProgress,
      getAvailableAchievements,
      resetProgress
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
