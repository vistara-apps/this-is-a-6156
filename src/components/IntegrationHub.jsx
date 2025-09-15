import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import IntegrationStatusBadge from './IntegrationStatusBadge';
import CreateNewButton from './CreateNewButton';
import { Search, Settings, Plus, ExternalLink } from 'lucide-react';

const IntegrationHub = () => {
  const { state, dispatch } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const availableIntegrations = [
    {
      platform: 'gmail',
      name: 'Gmail',
      description: 'Access emails, send messages, and manage labels',
      icon: '📧',
      category: 'Email',
      isConnected: state.integrations.some(i => i.platform === 'gmail' && i.status === 'connected')
    },
    {
      platform: 'google-calendar',
      name: 'Google Calendar',
      description: 'Schedule events, check availability, and manage calendars',
      icon: '📅',
      category: 'Calendar',
      isConnected: state.integrations.some(i => i.platform === 'google-calendar' && i.status === 'connected')
    },
    {
      platform: 'slack',
      name: 'Slack',
      description: 'Send messages, monitor channels, and manage teams',
      icon: '💬',
      category: 'Communication',
      isConnected: state.integrations.some(i => i.platform === 'slack' && i.status === 'connected')
    },
    {
      platform: 'notion',
      name: 'Notion',
      description: 'Manage databases, pages, and collaborative workspaces',
      icon: '📝',
      category: 'Productivity',
      isConnected: false
    },
    {
      platform: 'google-drive',
      name: 'Google Drive',
      description: 'Upload, download, and organize files and folders',
      icon: '📁',
      category: 'Storage',
      isConnected: false
    },
    {
      platform: 'trello',
      name: 'Trello',
      description: 'Manage boards, cards, and project workflows',
      icon: '📋',
      category: 'Project Management',
      isConnected: false
    }
  ];

  const filteredIntegrations = availableIntegrations.filter(integration =>
    integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    integration.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    integration.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleConnect = (platform) => {
    // Simulate connection process
    const existingIntegration = state.integrations.find(i => i.platform === platform);
    
    if (existingIntegration) {
      dispatch({
        type: 'UPDATE_INTEGRATION',
        payload: {
          integrationId: existingIntegration.integrationId,
          status: 'connected'
        }
      });
    } else {
      // Add new integration
      dispatch({
        type: 'UPDATE_INTEGRATION',
        payload: {
          integrationId: Date.now().toString(),
          platform,
          status: 'connected',
          createdAt: new Date().toISOString()
        }
      });
    }
  };

  const handleDisconnect = (platform) => {
    const integration = state.integrations.find(i => i.platform === platform);
    if (integration) {
      dispatch({
        type: 'UPDATE_INTEGRATION',
        payload: {
          integrationId: integration.integrationId,
          status: 'disconnected'
        }
      });
    }
  };

  const connectedCount = availableIntegrations.filter(i => i.isConnected).length;

  return (
    <div className="h-full flex flex-col bg-bg">
      {/* Header */}
      <div className="bg-surface border-b border-gray-200 p-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Integration Hub</h1>
            <p className="text-text-secondary mt-1">Connect your favorite tools and services</p>
          </div>
          <CreateNewButton onClick={() => {}}>
            Add Custom Integration
          </CreateNewButton>
        </div>

        {/* Search */}
        <div className="mt-lg">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search integrations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-surface border-b border-gray-200 p-lg">
        <div className="grid grid-cols-3 gap-lg text-center">
          <div>
            <div className="text-2xl font-bold text-accent">{connectedCount}</div>
            <div className="text-sm text-text-secondary">Connected</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{availableIntegrations.length}</div>
            <div className="text-sm text-text-secondary">Available</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-500">
              {availableIntegrations.length - connectedCount}
            </div>
            <div className="text-sm text-text-secondary">Pending</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-lg overflow-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {filteredIntegrations.map((integration, index) => (
            <motion.div
              key={integration.platform}
              className="bg-surface rounded-lg border border-gray-200 p-lg shadow-card hover:shadow-lg transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-md">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{integration.icon}</div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{integration.name}</h3>
                    <span className="text-xs text-text-secondary bg-gray-100 px-2 py-1 rounded-full">
                      {integration.category}
                    </span>
                  </div>
                </div>
                <IntegrationStatusBadge 
                  status={integration.isConnected ? 'connected' : 'disconnected'} 
                />
              </div>

              {/* Description */}
              <p className="text-text-secondary text-sm mb-lg leading-relaxed">
                {integration.description}
              </p>

              {/* Actions */}
              <div className="flex items-center justify-between">
                {integration.isConnected ? (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleDisconnect(integration.platform)}
                      className="px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Disconnect
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Settings className="w-4 h-4 text-text-secondary" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleConnect(integration.platform)}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Connect</span>
                  </button>
                )}
                
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <ExternalLink className="w-4 h-4 text-text-secondary" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredIntegrations.length === 0 && (
          <motion.div
            className="flex flex-col items-center justify-center h-64 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">No integrations found</h3>
            <p className="text-text-secondary max-w-md">
              No integrations match "{searchTerm}". Try adjusting your search.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default IntegrationHub;