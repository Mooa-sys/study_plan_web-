import React from 'react';
import { useApp } from '@/context/AppContext';
import { clsx } from 'clsx';
import { Lock } from 'lucide-react';

export const Achievements: React.FC = () => {
  const { userProgress, getAvailableAchievements } = useApp();
  const allAchievements = getAvailableAchievements();
  const unlockedIds = new Set(userProgress.achievements.map(a => a.id));

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          成就中心
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          记录你的每一个里程碑，收集所有徽章！
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {allAchievements.map((achievement) => {
          const isUnlocked = unlockedIds.has(achievement.id);
          return (
            <div 
              key={achievement.id}
              className={clsx(
                "relative flex flex-col items-center p-6 bg-white rounded-xl border transition-all duration-200",
                isUnlocked 
                  ? "border-amber-200 shadow-sm bg-gradient-to-br from-white to-amber-50" 
                  : "border-slate-200 opacity-60 grayscale"
              )}
            >
              <div className="text-4xl mb-4">
                {achievement.icon}
              </div>
              <h3 className={clsx("text-lg font-bold mb-2", isUnlocked ? "text-slate-900" : "text-slate-500")}>
                {achievement.title}
              </h3>
              <p className="text-sm text-center text-slate-500 mb-4">
                {achievement.description}
              </p>
              
              {!isUnlocked && (
                <div className="absolute top-3 right-3">
                  <Lock className="w-4 h-4 text-slate-400" />
                </div>
              )}
              
              {isUnlocked && (
                <div className="mt-auto pt-2 text-xs font-medium text-amber-600 bg-amber-100 px-2 py-1 rounded-full">
                  已解锁
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
