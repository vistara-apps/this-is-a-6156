import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Sidebar from './components/Sidebar';
import WorkflowBuilderCanvas from './components/WorkflowBuilderCanvas';
import PropertyPanel from './components/PropertyPanel';
import AgentsDashboard from './components/AgentsDashboard';
import IntegrationHub from './components/IntegrationHub';
import KnowledgeBase from './components/KnowledgeBase';
import { AppProvider } from './context/AppContext';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedNode, setSelectedNode] = useState(null);

  const renderMainContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <AgentsDashboard />;
      case 'workflow-builder':
        return <WorkflowBuilderCanvas selectedNode={selectedNode} setSelectedNode={setSelectedNode} />;
      case 'integrations':
        return <IntegrationHub />;
      case 'knowledge-base':
        return <KnowledgeBase />;
      default:
        return <AgentsDashboard />;
    }
  };

  return (
    <AppProvider>
      <AppShell>
        <div className="flex h-screen bg-bg overflow-hidden">
          <Sidebar activeView={activeView} setActiveView={setActiveView} />
          <div className="flex-1 flex">
            <main className="flex-1 overflow-hidden">
              {renderMainContent()}
            </main>
            {activeView === 'workflow-builder' && selectedNode && (
              <PropertyPanel selectedNode={selectedNode} setSelectedNode={setSelectedNode} />
            )}
          </div>
        </div>
      </AppShell>
    </AppProvider>
  );
}

export default App;