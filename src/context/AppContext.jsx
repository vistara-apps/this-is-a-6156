import React, { createContext, useContext, useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

const initialState = {
  agents: [
    {
      agentId: uuidv4(),
      name: 'Email Summarizer',
      description: 'Automatically summarizes incoming emails and highlights important items',
      goal: 'Process and summarize email content',
      instructions: 'Read email content, extract key points, and create concise summaries',
      knowledgeBaseIds: [],
      modelConfig: { model: 'gpt-4', temperature: 0.3 },
      status: 'active',
      createdAt: new Date().toISOString()
    },
    {
      agentId: uuidv4(),
      name: 'Task Scheduler',
      description: 'Manages project deadlines and schedules team meetings',
      goal: 'Optimize team scheduling and task management',
      instructions: 'Analyze calendar availability, suggest optimal meeting times, track deadlines',
      knowledgeBaseIds: [],
      modelConfig: { model: 'gpt-4', temperature: 0.5 },
      status: 'active',
      createdAt: new Date().toISOString()
    }
  ],
  workflowApps: [],
  knowledgeBases: [
    {
      kbId: uuidv4(),
      name: 'Company SOPs',
      sourceType: 'google-drive',
      sourceDetails: { folderId: 'sop-folder-123' },
      indexingStatus: 'completed',
      createdAt: new Date().toISOString()
    }
  ],
  integrations: [
    {
      integrationId: uuidv4(),
      platform: 'gmail',
      status: 'connected',
      createdAt: new Date().toISOString()
    },
    {
      integrationId: uuidv4(),
      platform: 'google-calendar',
      status: 'connected',
      createdAt: new Date().toISOString()
    },
    {
      integrationId: uuidv4(),
      platform: 'slack',
      status: 'disconnected',
      createdAt: new Date().toISOString()
    }
  ]
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_AGENT':
      return {
        ...state,
        agents: [...state.agents, { ...action.payload, agentId: uuidv4(), createdAt: new Date().toISOString() }]
      };
    case 'UPDATE_AGENT':
      return {
        ...state,
        agents: state.agents.map(agent => 
          agent.agentId === action.payload.agentId ? { ...agent, ...action.payload } : agent
        )
      };
    case 'DELETE_AGENT':
      return {
        ...state,
        agents: state.agents.filter(agent => agent.agentId !== action.payload)
      };
    case 'ADD_WORKFLOW_APP':
      return {
        ...state,
        workflowApps: [...state.workflowApps, { ...action.payload, appId: uuidv4(), createdAt: new Date().toISOString() }]
      };
    case 'UPDATE_INTEGRATION':
      return {
        ...state,
        integrations: state.integrations.map(integration =>
          integration.integrationId === action.payload.integrationId 
            ? { ...integration, ...action.payload } 
            : integration
        )
      };
    case 'ADD_KNOWLEDGE_BASE':
      return {
        ...state,
        knowledgeBases: [...state.knowledgeBases, { ...action.payload, kbId: uuidv4(), createdAt: new Date().toISOString() }]
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}