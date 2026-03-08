import { Achievement, UserProgress } from '@/types';

class AchievementSystem {
  private achievements: Achievement[] = [
    {
      id: 'first-task',
      title: '初次尝试',
      description: '完成第一个学习任务',
      icon: '🎯',
      unlockedAt: new Date(0), // Placeholder, will be updated when unlocked
      category: 'milestone'
    },
    {
      id: 'week-streak-7',
      title: '坚持一周',
      description: '连续学习7天',
      icon: '🔥',
      unlockedAt: new Date(0),
      category: 'consistency'
    },
    {
      id: 'phase-1-complete',
      title: '基础夯实',
      description: '完成第一阶段所有任务',
      icon: '📚',
      unlockedAt: new Date(0),
      category: 'milestone'
    },
    {
      id: 'first-hour',
      title: '首次一小时',
      description: '累计学习时长达到1小时',
      icon: '⏰',
      unlockedAt: new Date(0),
      category: 'time'
    },
    {
      id: 'study-10-hours',
      title: '学习新星',
      description: '累计学习时长达到10小时',
      icon: '🌟',
      unlockedAt: new Date(0),
      category: 'time'
    },
    {
      id: 'study-100-hours',
      title: '学习达人',
      description: '累计学习时长达到100小时',
      icon: '💯',
      unlockedAt: new Date(0),
      category: 'time'
    },
    {
      id: 'today-2-hours',
      title: '今日学霸',
      description: '今日学习时长达到2小时',
      icon: '📈',
      unlockedAt: new Date(0),
      category: 'time'
    }
  ];

  getAllAchievements(): Achievement[] {
    return this.achievements;
  }
  
  checkAchievements(userProgress: UserProgress): Achievement[] {
    const newAchievements: Achievement[] = [];
    const unlockedIds = new Set(userProgress.achievements.map(a => a.id));
    
    // Check 'first-task'
    if (!unlockedIds.has('first-task') && userProgress.completedTasks.length >= 1) {
      newAchievements.push(this.createUnlockedAchievement('first-task'));
    }
    
    // Check 'week-streak-7'
    if (!unlockedIds.has('week-streak-7') && userProgress.streakDays >= 7) {
      newAchievements.push(this.createUnlockedAchievement('week-streak-7'));
    }
    
    // Check 'first-hour'
    if (!unlockedIds.has('first-hour') && userProgress.totalStudyMinutes >= 60) {
      newAchievements.push(this.createUnlockedAchievement('first-hour'));
    }
    
    // Check 'study-10-hours'
    if (!unlockedIds.has('study-10-hours') && userProgress.totalStudyMinutes >= 600) {
      newAchievements.push(this.createUnlockedAchievement('study-10-hours'));
    }
    
    // Check 'study-100-hours'
    if (!unlockedIds.has('study-100-hours') && userProgress.totalStudyMinutes >= 6000) {
      newAchievements.push(this.createUnlockedAchievement('study-100-hours'));
    }
    
    // Check 'today-2-hours'
    if (!unlockedIds.has('today-2-hours') && userProgress.todayStudyMinutes >= 120) {
      newAchievements.push(this.createUnlockedAchievement('today-2-hours'));
    }

    // Note: 'phase-1-complete' logic would require checking specific tasks, 
    // which is better handled when a task is completed or by passing the roadmap data.
    // For simplicity, we'll assume the context handles complex phase completion checks.
    
    return newAchievements;
  }

  private createUnlockedAchievement(id: string): Achievement {
    const template = this.achievements.find(a => a.id === id);
    if (!template) throw new Error(`Achievement ${id} not found`);
    
    return {
      ...template,
      unlockedAt: new Date()
    };
  }
}

export const achievementSystem = new AchievementSystem();
