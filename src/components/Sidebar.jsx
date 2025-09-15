import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Workflow, 
  Bot, 
  Database, 
  Link, 
  Settings,
  Plus,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ activeView, setActiveView, variant = 'primary' }) => {
  const [collapsed, setCollapsed] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'workflow-builder', icon: Workflow, label: 'Workflow Builder' },
    { id: 'agents', icon: Bot, label: 'AI Agents' },
    { id: 'knowledge-base', icon: Database, label: 'Knowledge Base' },
    { id: 'integrations', icon: Link, label: 'Integrations' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <motion.div 
      className={`bg-surface border-r border-gray-200 h-screen flex flex-col shadow-card ${
        collapsed ? 'w-16' : 'w-64'
      } transition-all duration-200`}
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {/* Header */}
      <div className="p-lg border-b border-gray-100 flex items-center justify-between">
        {!collapsed && (
          <motion.div 
            className="flex items-center space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Workflow className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-text-primary">FlowForge</h1>
          </motion.div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ChevronRight className={`w-4 h-4 transition-transform ${collapsed ? '' : 'rotate-180'}`} />
        </button>
      </div>

      {/* Create New Button */}
      <div className="p-lg">
        <button className={`w-full flex items-center justify-center space-x-2 bg-primary text-white rounded-lg py-3 px-4 hover:bg-opacity-90 transition-colors ${
          collapsed ? 'px-2' : ''
        }`}>
          <Plus className="w-5 h-5" />
          {!collapsed && <span className="font-medium">Create New</span>}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-lg space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-primary bg-opacity-10 text-primary' 
                  : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
              } ${collapsed ? 'justify-center' : ''}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon className="w-5 h-5" />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </motion.button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-lg border-t border-gray-100">
        {!collapsed && (
          <div className="text-xs text-text-secondary">
            <p>Version 1.0.0</p>
            <p className="mt-1">© 2024 FlowForge</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Sidebar;