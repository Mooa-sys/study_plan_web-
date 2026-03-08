## 1. 架构设计

```mermaid
graph TD
  A[User Browser] --> B[React Application]
  B --> C[Context API State Management]
  C --> D[LocalStorage Persistence]
  C --> E[In-Memory State]
  
  subgraph "Frontend Layer"
    B
    C
  end
  
  subgraph "Data Layer"
    D
    E
  end
```

## 2. 技术描述

- **Frontend**: React@18 + TypeScript + Tailwind CSS + Vite
- **Initialization Tool**: vite-init
- **Backend**: None (Pure Frontend Application)
- **State Management**: React Context API + Custom Hooks
- **Persistence**: LocalStorage API with data encryption
- **UI Components**: Headless UI + Heroicons
- **Charts**: Chart.js for progress visualization
- **Rich Text**: React Quill for note editing

## 3. 路由定义

| Route | Purpose |
|-------|---------|
| / | Dashboard homepage with overall progress and navigation |
| /phase/:phaseId | Phase detail view with task lists and resources |
| /task/:taskId | Task detail page with instructions and note-taking |
| /resources | Resource library with videos, templates, and interview questions |
| /achievements | Achievement gallery and learning milestones |

## 4. 数据结构设计

### 4.1 学习路线图数据结构

```typescript
interface LearningRoadmap {
  id: string;
  title: string;
  description: string;
  totalWeeks: number;
  phases: LearningPhase[];
}

interface LearningPhase {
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

interface LearningTask {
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

interface Resource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'template' | 'tool';
  url: string;
  description: string;
  duration?: string;
  phaseId: string;
}
```

### 4.2 用户进度数据结构

```typescript
interface UserProgress {
  userId: string;
  roadmapId: string;
  currentPhaseId: string;
  totalProgress: number;
  streakDays: number;
  lastStudyDate: Date;
  totalStudyHours: number;
  totalStudyMinutes: number;
  todayStudyMinutes: number;
  completedTasks: string[];
  achievements: Achievement[];
  dailyGoal: number;
  weeklyGoal: number;
  studySessions: StudySession[];
  isTimerRunning: boolean;
  currentSessionStartTime?: Date;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  category: 'milestone' | 'consistency' | 'speed' | 'mastery';
}

interface StudySession {
  id: string;
  taskId?: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  notes: string;
  phaseId?: string;
  type: 'task' | 'free';
}
```

### 4.3 本地存储结构

```typescript
interface LocalStorageData {
  version: string;
  timestamp: number;
  userProgress: UserProgress;
  taskNotes: Record<string, string>;
  completedTasks: string[];
  studySessions: StudySession[];
  preferences: UserPreferences;
  timerState: TimerState;
}

interface TimerState {
  isRunning: boolean;
  startTime: Date | null;
  currentDuration: number;
  sessionType: 'task' | 'free';
  taskId?: string;
}

interface UserPreferences {
  theme: 'light' | 'dark';
  language: 'zh-CN';
  notifications: boolean;
  dailyGoal: number;
  autoSave: boolean;
}
```

## 5. 状态管理架构

### 5.1 Context 结构

```typescript
interface AppContextType {
  // 数据状态
  roadmap: LearningRoadmap;
  userProgress: UserProgress;
  timerState: TimerState;
  
  // 操作方法
  completeTask: (taskId: string, notes?: string) => void;
  updateNotes: (taskId: string, notes: string) => void;
  setCurrentPhase: (phaseId: string) => void;
  unlockPhase: (phaseId: string) => void;
  
  // 计时器相关方法
  startTimer: (type: 'task' | 'free', taskId?: string) => void;
  pauseTimer: () => void;
  stopTimer: () => void;
  tick: () => void;
  
  // 计算属性
  getPhaseProgress: (phaseId: string) => number;
  getOverallProgress: () => number;
  getAvailableAchievements: () => Achievement[];
  getTodayStudyTime: () => number;
  getTotalStudyTime: () => number;
  
  // 工具方法
  exportProgress: () => string;
  importProgress: (data: string) => void;
  resetProgress: () => void;
}
```

### 5.2 自定义 Hooks

```typescript
// 进度相关 Hook
function useProgress(): {
  progress: number;
  completedTasks: number;
  totalTasks: number;
  streakDays: number;
}

// 任务相关 Hook
function useTasks(phaseId: string): {
  tasks: LearningTask[];
  completedCount: number;
  completeTask: (taskId: string) => void;
  updateTaskNotes: (taskId: string, notes: string) => void;
}

// 成就相关 Hook
function useAchievements(): {
  achievements: Achievement[];
  checkNewAchievements: () => Achievement[];
  unlockAchievement: (achievementId: string) => void;
}

// 计时器相关 Hook
function useTimer(): {
  isRunning: boolean;
  currentTime: number;
  startTimer: (type: 'task' | 'free', taskId?: string) => void;
  pauseTimer: () => void;
  stopTimer: () => void;
  formatTime: (seconds: number) => string;
}

// 本地存储 Hook
function useLocalStorage<T>(key: string, initialValue: T): [
  T,
  (value: T | ((val: T) => T)) => void,
  () => void
]
```

## 6. 核心功能实现

### 6.1 进度持久化

```typescript
class ProgressService {
  private readonly STORAGE_KEY = 'ai-fullstack-roadmap-progress';
  private readonly ENCRYPTION_KEY = 'roadmap-2024';
  
  saveProgress(data: LocalStorageData): void {
    const encrypted = this.encryptData(data);
    localStorage.setItem(this.STORAGE_KEY, encrypted);
  }
  
  loadProgress(): LocalStorageData | null {
    const encrypted = localStorage.getItem(this.STORAGE_KEY);
    if (!encrypted) return null;
    
    try {
      return this.decryptData(encrypted);
    } catch (error) {
      console.error('Failed to load progress:', error);
      return null;
    }
  }
  
  private encryptData(data: LocalStorageData): string {
    // 简单的数据加密，防止用户直接修改
    return btoa(JSON.stringify(data));
  }
  
  private decryptData(encrypted: string): LocalStorageData {
    return JSON.parse(atob(encrypted));
  }
}
```

### 6.2 成就系统

```typescript
class AchievementSystem {
  private achievements: Achievement[] = [
    {
      id: 'first-task',
      title: '初次尝试',
      description: '完成第一个学习任务',
      icon: '🎯',
      category: 'milestone'
    },
    {
      id: 'week-streak-7',
      title: '坚持一周',
      description: '连续学习7天',
      icon: '🔥',
      category: 'consistency'
    },
    {
      id: 'phase-1-complete',
      title: '基础夯实',
      description: '完成第一阶段所有任务',
      icon: '📚',
      category: 'milestone'
    },
    {
      id: 'first-hour',
      title: '首次一小时',
      description: '累计学习时长达到1小时',
      icon: '⏰',
      category: 'time'
    },
    {
      id: 'study-10-hours',
      title: '学习新星',
      description: '累计学习时长达到10小时',
      icon: '🌟',
      category: 'time'
    },
    {
      id: 'study-100-hours',
      title: '学习达人',
      description: '累计学习时长达到100小时',
      icon: '💯',
      category: 'time'
    },
    {
      id: 'today-2-hours',
      title: '今日学霸',
      description: '今日学习时长达到2小时',
      icon: '📈',
      category: 'time'
    }
  ];
  
  checkAchievements(userProgress: UserProgress): Achievement[] {
    const newAchievements: Achievement[] = [];
    
    // 检查各种成就条件
    if (userProgress.completedTasks.length === 1) {
      newAchievements.push(this.achievements.find(a => a.id === 'first-task')!);
    }
    
    if (userProgress.streakDays >= 7) {
      newAchievements.push(this.achievements.find(a => a.id === 'week-streak-7')!);
    }
    
    // 检查时间相关成就
    if (userProgress.totalStudyMinutes >= 60) {
      newAchievements.push(this.achievements.find(a => a.id === 'first-hour')!);
    }
    
    if (userProgress.totalStudyMinutes >= 600) {
      newAchievements.push(this.achievements.find(a => a.id === 'study-10-hours')!);
    }
    
    if (userProgress.totalStudyMinutes >= 6000) {
      newAchievements.push(this.achievements.find(a => a.id === 'study-100-hours')!);
    }
    
    if (userProgress.todayStudyMinutes >= 120) {
      newAchievements.push(this.achievements.find(a => a.id === 'today-2-hours')!);
    }
    
    return newAchievements;
  }
}
```

### 6.3 数据验证

```typescript
class DataValidator {
  static validateRoadmap(data: any): LearningRoadmap {
    // 验证数据结构完整性
    if (!data.id || !data.title || !data.phases) {
      throw new Error('Invalid roadmap data structure');
    }
    
    // 验证每个阶段的完整性
    data.phases.forEach((phase: any) => {
      if (!phase.id || !phase.title || !phase.tasks) {
        throw new Error(`Invalid phase data: ${phase.id}`);
      }
    });
    
    return data as LearningRoadmap;
  }
  
  static validateProgress(data: any): UserProgress {
    // 验证用户进度数据
    if (!data.userId || typeof data.totalProgress !== 'number') {
      throw new Error('Invalid progress data');
    }
    
    return data as UserProgress;
  }
}
```

## 7. 性能优化

### 7.1 懒加载
- 按阶段懒加载任务数据
- 图片和资源懒加载
- 组件代码分割

### 7.2 缓存策略
- 学习数据本地缓存
- 资源文件浏览器缓存
- 计算结果记忆化

### 7.3 错误处理
- 本地存储异常处理
- 数据损坏恢复机制
- 用户操作错误提示