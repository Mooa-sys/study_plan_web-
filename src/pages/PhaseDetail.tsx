import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { TaskItem } from '@/components/TaskItem';
import { ArrowLeft, Lock } from 'lucide-react';

export const PhaseDetail: React.FC = () => {
  const { phaseId } = useParams<{ phaseId: string }>();
  const { roadmap, getPhaseProgress } = useApp();
  
  const phase = roadmap.phases.find(p => p.id === phaseId);
  
  if (!phase) {
    return <div>Phase not found</div>;
  }

  const progress = getPhaseProgress(phase.id);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <Link to="/" className="inline-flex items-center text-sm text-slate-500 hover:text-blue-600 mb-4">
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回仪表盘
        </Link>
        
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">
                {phase.weekRange}
              </span>
              {phase.isLocked && (
                <span className="flex items-center text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                  <Lock className="w-3 h-3 mr-1" /> 锁定
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-slate-900">{phase.title}</h1>
            <p className="mt-2 text-lg text-slate-600">{phase.description}</p>
          </div>
          
          <div className="hidden sm:block text-right">
            <div className="text-3xl font-bold text-blue-600">{progress}%</div>
            <div className="text-sm text-slate-500">完成度</div>
          </div>
        </div>
      </div>

      {/* Objectives */}
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
        <h3 className="text-lg font-medium text-blue-900 mb-3">本阶段目标</h3>
        <ul className="list-disc list-inside space-y-2 text-blue-800">
          {phase.objectives.map((obj, index) => (
            <li key={index}>{obj}</li>
          ))}
        </ul>
      </div>

      {/* Task List */}
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-4">任务清单</h3>
        <div className="space-y-4">
          {phase.tasks.length > 0 ? (
            phase.tasks.map(task => (
              <TaskItem key={task.id} task={task} phaseId={phase.id} />
            ))
          ) : (
            <div className="text-center py-12 bg-slate-50 rounded-lg border border-slate-200 border-dashed">
              <p className="text-slate-500">本阶段暂无任务，敬请期待更新。</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
