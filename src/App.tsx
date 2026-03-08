import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { Layout } from '@/components/Layout';
import { Dashboard } from '@/pages/Dashboard';
import { Phases } from '@/pages/Phases';
import { PhaseDetail } from '@/pages/PhaseDetail';
import { TaskDetail } from '@/pages/TaskDetail';
import { Resources } from '@/pages/Resources';
import { Achievements } from '@/pages/Achievements';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/phases" element={<Phases />} />
            <Route path="/phases/:phaseId" element={<PhaseDetail />} />
            <Route path="/phases/:phaseId/tasks/:taskId" element={<TaskDetail />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;
