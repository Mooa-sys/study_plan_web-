import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, ChevronRight } from 'lucide-react';
import { LearningPhase } from '@/types';
import { clsx } from 'clsx';
import { useApp } from '@/context/AppContext';

interface PhaseCardProps {
  phase: LearningPhase;
}

export const PhaseCard: React.FC<PhaseCardProps> = ({ phase }) => {
  const { getPhaseProgress } = useApp();
  const progress = getPhaseProgress(phase.id);
  
  return (
    <div className={clsx(
      "relative bg-white rounded-xl border p-6 transition-all duration-200",
      phase.isLocked 
        ? "border-slate-200 opacity-75" 
        : "border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-1 rounded">
            {phase.weekRange}
          </span>
          {phase.isLocked && <Lock className="w-4 h-4 text-slate-400" />}
        </div>
        {!phase.isLocked && (
          <div className="text-sm font-medium text-blue-600">
            {progress}% 完成
          </div>
        )}
      </div>
      
      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600">
        {phase.title}
      </h3>
      
      <p className="text-slate-600 text-sm mb-6 line-clamp-2">
        {phase.description}
      </p>
      
      {/* Progress Bar */}
      {!phase.isLocked && (
        <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      
      <div className="flex justify-between items-center mt-auto">
        <div className="text-xs text-slate-500">
          {phase.tasks.length} 个任务 · {phase.duration} 周
        </div>
        
        {phase.isLocked ? (
          <button disabled className="text-sm text-slate-400 font-medium cursor-not-allowed">
            待解锁
          </button>
        ) : (
          <Link 
            to={`/phases/${phase.id}`}
            className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            开始学习 <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        )}
      </div>
    </div>
  );
};
