import React, { useMemo } from 'react';
import { Play, Pause, Square, Clock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { clsx } from 'clsx';

interface TimerProps {
  className?: string;
  taskId?: string;
}

export const Timer: React.FC<TimerProps> = ({ className, taskId }) => {
  const { timerState, startTimer, pauseTimer, stopTimer } = useApp();
  
  const formattedTime = useMemo(() => {
    const seconds = timerState.currentDuration;
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    
    if (h > 0) {
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }, [timerState.currentDuration]);

  const handleStart = () => {
    startTimer(taskId ? 'task' : 'free', taskId);
  };

  return (
    <div className={clsx("bg-white p-4 rounded-lg shadow-sm border border-slate-200", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={clsx(
            "p-2 rounded-full",
            timerState.isRunning ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"
          )}>
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">学习计时</div>
            <div className="text-2xl font-mono font-bold text-slate-900">{formattedTime}</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {!timerState.isRunning ? (
            <button
              onClick={handleStart}
              className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
              title="开始学习"
            >
              <Play className="w-5 h-5 fill-current" />
            </button>
          ) : (
            <button
              onClick={pauseTimer}
              className="p-2 rounded-full bg-amber-500 text-white hover:bg-amber-600 transition-colors shadow-sm"
              title="暂停"
            >
              <Pause className="w-5 h-5 fill-current" />
            </button>
          )}
          
          {(timerState.isRunning || timerState.currentDuration > 0) && (
            <button
              onClick={stopTimer}
              className="p-2 rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300 transition-colors"
              title="结束本次学习"
            >
              <Square className="w-5 h-5 fill-current" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
