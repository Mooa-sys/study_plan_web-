import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Circle, Clock, ChevronRight } from 'lucide-react';
import { LearningTask } from '@/types';
import { clsx } from 'clsx';
import { useApp } from '@/context/AppContext';

interface TaskItemProps {
  task: LearningTask;
  phaseId: string;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, phaseId }) => {
  const { userProgress } = useApp();
  const isCompleted = userProgress.completedTasks.includes(task.id);

  const difficultyColors = {
    easy: 'text-emerald-600 bg-emerald-50',
    medium: 'text-amber-600 bg-amber-50',
    hard: 'text-rose-600 bg-rose-50',
  };

  return (
    <Link 
      to={`/phases/${phaseId}/tasks/${task.id}`}
      className="block bg-white border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all duration-200"
    >
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={clsx("flex-shrink-0", isCompleted ? "text-emerald-500" : "text-slate-300")}>
            {isCompleted ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
          </div>
          
          <div>
            <h4 className={clsx(
              "text-base font-medium",
              isCompleted ? "text-slate-500 line-through" : "text-slate-900"
            )}>
              {task.title}
            </h4>
            <div className="flex items-center mt-1 space-x-3 text-xs text-slate-500">
              <span className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {task.estimatedHours} 小时
              </span>
              <span className={clsx("px-2 py-0.5 rounded-full font-medium", difficultyColors[task.difficulty])}>
                {task.difficulty === 'easy' ? '简单' : task.difficulty === 'medium' ? '中等' : '困难'}
              </span>
            </div>
          </div>
        </div>
        
        <ChevronRight className="w-5 h-5 text-slate-400" />
      </div>
    </Link>
  );
};
