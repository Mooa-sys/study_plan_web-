import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useApp } from '@/context/AppContext';
import { Timer } from '@/components/Timer';
import { ArrowLeft, CheckCircle, Circle, Bot, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';

export const TaskDetail: React.FC = () => {
  const { phaseId, taskId } = useParams<{ phaseId: string; taskId: string }>();
  const { roadmap, userProgress, completeTask, updateNotes } = useApp();
  
  const phase = roadmap.phases.find(p => p.id === phaseId);
  const task = phase?.tasks.find(t => t.id === taskId);
  
  const [notes, setNotes] = useState('');
  
  useEffect(() => {
    // Load existing notes if any (mocked logic as notes are not fully persisted in context example yet)
    // In a real app, we'd pull from userProgress.taskNotes or similar
    if (task) {
        // Here we just use local state for now as placeholder
    }
  }, [taskId, task]);

  if (!phase || !task) {
    return <div>Task not found</div>;
  }

  const isCompleted = userProgress.completedTasks.includes(task.id);

  const handleToggleComplete = () => {
    completeTask(task.id);
  };

  const handleNotesChange = (value: string) => {
    setNotes(value);
    updateNotes(task.id, value);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Navigation */}
      <nav className="flex items-center text-sm text-slate-500 mb-4">
        <Link to={`/phases/${phaseId}`} className="hover:text-blue-600 flex items-center">
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回阶段详情
        </Link>
        <span className="mx-2">/</span>
        <span className="truncate">{task.title}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">{task.title}</h1>
          <p className="text-slate-600">{task.description}</p>
          
          <div className="flex items-center mt-4 space-x-4">
            <button
              onClick={handleToggleComplete}
              className={clsx(
                "flex items-center px-4 py-2 rounded-lg font-medium transition-colors",
                isCompleted 
                  ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200" 
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              )}
            >
              {isCompleted ? <CheckCircle className="w-5 h-5 mr-2" /> : <Circle className="w-5 h-5 mr-2" />}
              {isCompleted ? "已完成" : "标记为完成"}
            </button>
            <span className="text-sm text-slate-500">
              预计耗时: {task.estimatedHours} 小时
            </span>
          </div>
        </div>
        
        <div className="w-full md:w-80 flex-shrink-0">
          <Timer taskId={task.id} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Requirements & AI Guidelines */}
        <div className="lg:col-span-2 space-y-6">
          {/* Completion Criteria */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-blue-500" />
              完成标准
            </h3>
            <ul className="space-y-3">
              {task.completionCriteria.map((criteria, idx) => (
                <li key={idx} className="flex items-start text-slate-700">
                  <span className="mr-2 text-slate-400">•</span>
                  {criteria}
                </li>
              ))}
            </ul>
          </div>

          {/* AI Guidelines */}
          <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
            <h3 className="text-lg font-bold text-purple-900 mb-4 flex items-center">
              <Bot className="w-5 h-5 mr-2" />
              AI 赋能指导
            </h3>
            <ul className="space-y-3">
              {task.aiGuidelines.map((guide, idx) => (
                <li key={idx} className="flex items-start text-purple-800">
                  <span className="mr-2 text-purple-400">✨</span>
                  {guide}
                </li>
              ))}
            </ul>
          </div>

          {/* Notes Editor */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-slate-500" />
              学习笔记
            </h3>
            <div className="h-64">
              <ReactQuill 
                theme="snow" 
                value={notes} 
                onChange={handleNotesChange}
                className="h-48"
                placeholder="记录你的学习心得..."
              />
            </div>
          </div>
        </div>

        {/* Right Column: Resources */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">相关资源</h3>
            {task.resources && task.resources.length > 0 ? (
              <ul className="space-y-4">
                {task.resources.map(resource => (
                  <li key={resource.id}>
                    <a 
                      href={resource.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
                    >
                      <div className="font-medium text-blue-600 mb-1">{resource.title}</div>
                      <div className="text-xs text-slate-500">{resource.type}</div>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-500 text-sm">暂无特定资源，请参考阶段资源。</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
