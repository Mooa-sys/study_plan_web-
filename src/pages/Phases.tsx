import React from 'react';
import { useApp } from '@/context/AppContext';
import { PhaseCard } from '@/components/PhaseCard';

export const Phases: React.FC = () => {
  const { roadmap } = useApp();

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          阶段学习
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          按照规划循序渐进，完成每一个阶段的学习目标。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {roadmap.phases.map((phase) => (
          <PhaseCard key={phase.id} phase={phase} />
        ))}
      </div>
    </div>
  );
};
