import React from 'react';
import { useApp } from '@/context/AppContext';
import { PhaseCard } from '@/components/PhaseCard';
import { Timer } from '@/components/Timer';
import { StatsCard } from '@/components/StatsCard';
import { Activity, Flame, Clock, Calendar } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { 
    userProgress, 
    roadmap, 
    getOverallProgress 
  } = useApp();

  const overallProgress = getOverallProgress();
  
  // Calculate stats
  const totalHours = Math.floor(userProgress.totalStudyMinutes / 60);
  const totalMinutes = Math.floor(userProgress.totalStudyMinutes % 60);
  const todayMinutes = Math.floor(userProgress.todayStudyMinutes);
  
  return (
    <div className="space-y-8">
      {/* Header & Timer */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            欢迎回来，未来的全栈工程师
          </h2>
          <p className="mt-1 text-slate-500">
            今天是你转型的第 {Math.floor((Date.now() - new Date(userProgress.lastStudyDate).getTime()) / (1000 * 60 * 60 * 24)) + 1} 天，继续加油！
          </p>
        </div>
        <div className="flex-shrink-0">
          <Timer />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="总体进度"
          value={`${overallProgress}%`}
          icon={Activity}
          color="blue"
          trend="稳步上升中"
        />
        <StatsCard
          title="连续打卡"
          value={`${userProgress.streakDays} 天`}
          icon={Flame}
          color="amber"
          description="保持连胜！"
        />
        <StatsCard
          title="累计学习"
          value={`${totalHours}h ${totalMinutes}m`}
          icon={Clock}
          color="purple"
          description="每一分钟都算数"
        />
        <StatsCard
          title="今日投入"
          value={`${todayMinutes}m`}
          icon={Calendar}
          color="emerald"
          description={`目标: ${userProgress.dailyGoal}m`}
        />
      </div>

      {/* Phases */}
      <div>
        <h3 className="text-lg font-medium leading-6 text-slate-900 mb-4">
          学习阶段
        </h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {roadmap.phases.map((phase) => (
            <PhaseCard key={phase.id} phase={phase} />
          ))}
        </div>
      </div>

      {/* Recent Achievements */}
      {userProgress.achievements.length > 0 && (
        <div>
          <h3 className="text-lg font-medium leading-6 text-slate-900 mb-4">
            最近成就
          </h3>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex flex-wrap gap-4">
              {userProgress.achievements.slice(-5).reverse().map((achievement) => (
                <div 
                  key={achievement.id}
                  className="flex items-center space-x-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100"
                  title={achievement.description}
                >
                  <span className="text-2xl">{achievement.icon}</span>
                  <span className="text-sm font-medium text-slate-700">{achievement.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
