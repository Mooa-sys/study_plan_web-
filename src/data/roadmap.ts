import { LearningRoadmap } from '@/types';

export const initialRoadmap: LearningRoadmap = {
  id: 'ai-fullstack-2024',
  title: 'AI赋能型全栈工程师转型计划',
  description: '半年在职转型 AI 赋能型全栈工程师的完整落地执行方案',
  totalWeeks: 24,
  phases: [
    {
      id: 'phase-1',
      title: '第一阶段：AI 赋能的前端工程化重构',
      description: '掌握现代前端技术栈，并学会使用 AI 工具提效',
      weekRange: '1-6周',
      duration: 6,
      objectives: [
        '熟练掌握 React 18 + TypeScript + Tailwind CSS',
        '掌握 Cursor/Trae 等 AI 编程工具的使用',
        '完成个人作品集网站开发'
      ],
      isLocked: false,
      prerequisites: [],
      resources: [],
      tasks: [
        {
          id: 'p1-t1',
          title: '环境配置与 AI 工具链搭建',
          description: '安装 Node.js, VS Code, 配置 Cursor/Trae, 学习基本的 Prompt 技巧',
          estimatedHours: 4,
          difficulty: 'easy',
          completionCriteria: ['成功运行 Hello World', '使用 AI 生成一段代码'],
          aiGuidelines: ['使用 "Explain this code" 功能', '尝试 "Refactor this function"'],
          deliverables: ['配置好的开发环境'],
          isCompleted: false,
          notes: '',
          resources: []
        },
        {
          id: 'p1-t2',
          title: 'React 18 核心概念复习',
          description: '复习 Hooks, Context, Suspense 等核心概念',
          estimatedHours: 8,
          difficulty: 'medium',
          completionCriteria: ['完成 React 官方文档学习'],
          aiGuidelines: ['让 AI 解释 useEffect 的依赖数组'],
          deliverables: ['学习笔记'],
          isCompleted: false,
          notes: '',
          resources: []
        }
      ]
    },
    {
      id: 'phase-2',
      title: '第二阶段：后端基础与 AI 辅助开发',
      description: '学习 Node.js/Python 后端开发，利用 AI 快速构建 API',
      weekRange: '7-12周',
      duration: 6,
      objectives: ['掌握 Node.js 或 Python 基础', '理解 RESTful API 设计'],
      isLocked: true,
      prerequisites: ['phase-1'],
      resources: [],
      tasks: []
    },
    {
      id: 'phase-3',
      title: '第三阶段：AI 应用开发与集成',
      description: '学习 LLM 原理，开发 RAG 应用',
      weekRange: '13-18周',
      duration: 6,
      objectives: ['理解 LLM 基本原理', '开发简单的 RAG 应用'],
      isLocked: true,
      prerequisites: ['phase-2'],
      resources: [],
      tasks: []
    },
    {
      id: 'phase-4',
      title: '第四阶段：全栈项目实战与职业转型',
      description: '综合运用所学知识，完成大型项目，准备面试',
      weekRange: '19-24周',
      duration: 6,
      objectives: ['完成全栈项目', '准备简历和面试'],
      isLocked: true,
      prerequisites: ['phase-3'],
      resources: [],
      tasks: []
    }
  ]
};
