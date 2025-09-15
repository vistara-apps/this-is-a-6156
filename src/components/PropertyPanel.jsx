import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Settings, Code, Database } from 'lucide-react';

const PropertyPanel = ({ selectedNode, setSelectedNode, variant = 'resizable' }) => {
  const [activeTab, setActiveTab] = useState('settings');

  if (!selectedNode) return null;

  const tabs = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'code', label: 'Code', icon: Code },
    { id: 'data', label: 'Data', icon: Database }
  ];

  const handleClose = () => {
    setSelectedNode(null);
  };

  return (
    <motion.div
      className="w-80 bg-surface border-l border-gray-200 h-full flex flex-col shadow-card"
      initial={{ x: 320, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 320, opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Header */}
      <div className="p-lg border-b border-gray-100 flex items-center justify-between">
        <h2 className="font-semibold text-text-primary">Node Properties</h2>
        <button
          onClick={handleClose}
          className="p-1 hover:bg-gray-100 rounded-md transition-colors"
        >
          <X className="w-4 h-4 text-text-secondary" />
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-100">
        <div className="flex">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-lg overflow-auto">
        {activeTab === 'settings' && (
          <motion.div
            className="space-y-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Node Info */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Node Name
              </label>
              <input
                type="text"
                value={selectedNode.data.label}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20"
                placeholder="Enter node name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Description
              </label>
              <textarea
                rows={3}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20"
                placeholder="Describe what this node does"
              />
            </div>

            {/* Node-specific settings */}
            {selectedNode.type === 'ai-agent' && (
              <div className="space-y-md">
                <h3 className="font-medium text-text-primary">AI Agent Configuration</h3>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Model
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20">
                    <option>GPT-4</option>
                    <option>GPT-3.5 Turbo</option>
                    <option>Claude-3</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Temperature
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    defaultValue="0.3"
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-text-secondary mt-1">
                    <span>Focused</span>
                    <span>Creative</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    System Prompt
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20"
                    placeholder="Enter system instructions for the AI agent"
                  />
                </div>
              </div>
            )}

            {selectedNode.type === 'trigger' && (
              <div className="space-y-md">
                <h3 className="font-medium text-text-primary">Trigger Configuration</h3>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Event Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20">
                    <option>Email Received</option>
                    <option>File Upload</option>
                    <option>Webhook</option>
                    <option>Schedule</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Filters
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20"
                    placeholder="e.g., subject contains 'urgent'"
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'code' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
              <div className="mb-2 text-gray-400">// Generated code for {selectedNode.data.label}</div>
              <div>function executeNode(input) {'{'}</div>
              <div className="ml-4">// Process input data</div>
              <div className="ml-4">const result = processData(input);</div>
              <div className="ml-4">return result;</div>
              <div>{'}'}</div>
            </div>
          </motion.div>
        )}

        {activeTab === 'data' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="space-y-md">
              <h3 className="font-medium text-text-primary">Input Schema</h3>
              <div className="bg-gray-50 p-3 rounded-lg">
                <code className="text-sm text-gray-700">
                  {JSON.stringify({
                    type: "object",
                    properties: {
                      input: { type: "string" },
                      metadata: { type: "object" }
                    }
                  }, null, 2)}
                </code>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div className="p-lg border-t border-gray-100">
        <button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors">
          Apply Changes
        </button>
      </div>
    </motion.div>
  );
};

export default PropertyPanel;