import React from 'react';
import { BookOpen, Video, FileText, PenTool } from 'lucide-react';

export const Resources: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          资源库
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          这里汇集了所有的学习资源，包括视频教程、文档资料、项目模板等。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Mock Resources Categories */}
        <div className="bg-white overflow-hidden shadow rounded-lg border border-slate-200">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Video className="h-6 w-6 text-slate-400" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">视频教程</dt>
                  <dd>
                    <div className="text-lg font-medium text-slate-900">B站精选集</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 px-5 py-3">
            <div className="text-sm">
              <a href="#" className="font-medium text-blue-700 hover:text-blue-900">
                查看所有视频
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg border border-slate-200">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FileText className="h-6 w-6 text-slate-400" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">文档资料</dt>
                  <dd>
                    <div className="text-lg font-medium text-slate-900">技术文档与PDF</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 px-5 py-3">
            <div className="text-sm">
              <a href="#" className="font-medium text-blue-700 hover:text-blue-900">
                查看所有文档
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg border border-slate-200">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <PenTool className="h-6 w-6 text-slate-400" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">项目模板</dt>
                  <dd>
                    <div className="text-lg font-medium text-slate-900">GitHub 仓库</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 px-5 py-3">
            <div className="text-sm">
              <a href="#" className="font-medium text-blue-700 hover:text-blue-900">
                查看所有模板
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center py-12">
        <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
        <h3 className="mt-2 text-sm font-medium text-slate-900">资源库正在建设中</h3>
        <p className="mt-1 text-sm text-slate-500">更多优质资源即将上线。</p>
      </div>
    </div>
  );
};
