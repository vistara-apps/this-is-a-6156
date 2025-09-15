import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import AgentCard from './AgentCard';
import CreateNewButton from './CreateNewButton';
import { Search, Filter, Grid, List } from 'lucide-react';

const AgentsDashboard = () => {
  const { state, dispatch } = useAppContext();
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredAgents = state.agents.filter(agent =>
    agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateAgent = () => {
    setShowCreateModal(true);
  };

  const handleToggleAgent = (agentId) => {
    const agent = state.agents.find(a => a.agentId === agentId);
    dispatch({
      type: 'UPDATE_AGENT',
      payload: {
        agentId,
        status: agent.status === 'active' ? 'inactive' : 'active'
      }
    });
  };

  return (
    <div className="h-full flex flex-col bg-bg">
      {/* Header */}
      <div className="bg-surface border-b border-gray-200 p-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">AI Agents</h1>
            <p className="text-text-secondary mt-1">Manage your automated AI assistants</p>
          </div>
          <CreateNewButton onClick={handleCreateAgent}>
            Create Agent
          </CreateNewButton>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center justify-between mt-lg">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search agents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20"
              />
            </div>
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'grid' ? 'bg-primary bg-opacity-10 text-primary' : 'text-text-secondary hover:bg-gray-100'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-primary bg-opacity-10 text-primary' : 'text-text-secondary hover:bg-gray-100'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-lg overflow-auto">
        {filteredAgents.length === 0 ? (
          <motion.div
            className="flex flex-col items-center justify-center h-64 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">No agents found</h3>
            <p className="text-text-secondary max-w-md">
              {searchTerm ? `No agents match "${searchTerm}"` : 'Create your first AI agent to get started'}
            </p>
          </motion.div>
        ) : (
          <motion.div
            className={viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg' 
              : 'space-y-md'
            }
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {filteredAgents.map((agent, index) => (
              <motion.div
                key={agent.agentId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <AgentCard
                  agent={agent}
                  variant="interactive"
                  onToggle={handleToggleAgent}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="bg-surface border-t border-gray-200 p-lg">
        <div className="grid grid-cols-3 gap-lg text-center">
          <div>
            <div className="text-2xl font-bold text-primary">{state.agents.length}</div>
            <div className="text-sm text-text-secondary">Total Agents</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent">
              {state.agents.filter(a => a.status === 'active').length}
            </div>
            <div className="text-sm text-text-secondary">Active</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-500">
              {state.integrations.filter(i => i.status === 'connected').length}
            </div>
            <div className="text-sm text-text-secondary">Integrations</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentsDashboard;