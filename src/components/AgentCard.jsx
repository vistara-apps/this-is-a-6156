import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Play, Pause, Settings, MoreVertical } from 'lucide-react';
import IntegrationStatusBadge from './IntegrationStatusBadge';

const AgentCard = ({ agent, variant = 'standard', onEdit, onToggle, onDelete }) => {
  const isInteractive = variant === 'interactive';

  return (
    <motion.div
      className={`bg-surface rounded-lg border border-gray-200 p-lg shadow-card hover:shadow-lg transition-shadow ${
        isInteractive ? 'cursor-pointer' : ''
      }`}
      whileHover={{ y: -2 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-md">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            agent.status === 'active' ? 'bg-accent bg-opacity-10 text-accent' : 'bg-gray-100 text-gray-400'
          }`}>
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{agent.name}</h3>
            <IntegrationStatusBadge status={agent.status} />
          </div>
        </div>
        
        {isInteractive && (
          <div className="flex items-center space-x-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggle?.(agent.agentId);
              }}
              className="p-1 hover:bg-gray-100 rounded-md transition-colors"
            >
              {agent.status === 'active' ? (
                <Pause className="w-4 h-4 text-text-secondary" />
              ) : (
                <Play className="w-4 h-4 text-text-secondary" />
              )}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(agent);
              }}
              className="p-1 hover:bg-gray-100 rounded-md transition-colors"
            >
              <Settings className="w-4 h-4 text-text-secondary" />
            </button>
            <button className="p-1 hover:bg-gray-100 rounded-md transition-colors">
              <MoreVertical className="w-4 h-4 text-text-secondary" />
            </button>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm mb-md leading-relaxed">
        {agent.description}
      </p>

      {/* Goals and Instructions */}
      <div className="space-y-sm">
        <div>
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wide">Goal</span>
          <p className="text-sm text-text-primary mt-1">{agent.goal}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-lg pt-md border-t border-gray-100">
        <div className="text-xs text-text-secondary">
          Model: {agent.modelConfig?.model || 'GPT-4'}
        </div>
        <div className="text-xs text-text-secondary">
          {new Date(agent.createdAt).toLocaleDateString()}
        </div>
      </div>
    </motion.div>
  );
};

export default AgentCard;