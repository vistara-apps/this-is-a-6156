import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import CreateNewButton from './CreateNewButton';
import IntegrationStatusBadge from './IntegrationStatusBadge';
import { 
  Search, 
  Upload, 
  Database, 
  FileText, 
  MessageSquare,
  Send,
  Folder,
  Link as LinkIcon
} from 'lucide-react';

const KnowledgeBase = () => {
  const { state, dispatch } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      type: 'system',
      message: 'Hello! I can help you find information from your knowledge base. What would you like to know?'
    }
  ]);

  const handleAddKnowledgeBase = () => {
    const newKB = {
      name: 'New Knowledge Base',
      sourceType: 'manual',
      sourceDetails: { description: 'Manually created knowledge base' },
      indexingStatus: 'pending'
    };
    
    dispatch({
      type: 'ADD_KNOWLEDGE_BASE',
      payload: newKB
    });
  };

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;

    const newMessage = {
      type: 'user',
      message: chatMessage,
      timestamp: new Date().toISOString()
    };

    setChatHistory([...chatHistory, newMessage]);
    setChatMessage('');

    // Simulate AI response
    setTimeout(() => {
      const response = {
        type: 'assistant',
        message: `Based on your knowledge base, I found relevant information about "${chatMessage}". Here are the key points from your documents...`,
        timestamp: new Date().toISOString(),
        sources: ['Company SOPs', 'Project Documentation']
      };
      setChatHistory(prev => [...prev, response]);
    }, 1000);
  };

  const sourceTypeIcons = {
    'google-drive': <Folder className="w-5 h-5" />,
    'notion': <FileText className="w-5 h-5" />,
    'manual': <Database className="w-5 h-5" />,
    'url': <LinkIcon className="w-5 h-5" />
  };

  return (
    <div className="h-full flex bg-bg">
      {/* Knowledge Base List */}
      <div className="w-1/3 bg-surface border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-lg border-b border-gray-100">
          <div className="flex items-center justify-between mb-md">
            <h2 className="text-xl font-semibold text-text-primary">Knowledge Bases</h2>
            <CreateNewButton
              onClick={handleAddKnowledgeBase}
              variant="secondary"
              iconOnly
            />
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search knowledge bases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20"
            />
          </div>
        </div>

        {/* Knowledge Base List */}
        <div className="flex-1 overflow-auto p-lg space-y-md">
          {state.knowledgeBases.map((kb, index) => (
            <motion.div
              key={kb.kbId}
              className="p-md border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {sourceTypeIcons[kb.sourceType] || <Database className="w-5 h-5" />}
                  <h3 className="font-medium text-text-primary">{kb.name}</h3>
                </div>
                <IntegrationStatusBadge status={kb.indexingStatus} />
              </div>
              
              <p className="text-sm text-text-secondary capitalize">
                {kb.sourceType.replace('-', ' ')} source
              </p>
              
              <div className="mt-2 text-xs text-text-secondary">
                {new Date(kb.createdAt).toLocaleDateString()}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add New Section */}
        <div className="p-lg border-t border-gray-100">
          <CreateNewButton onClick={handleAddKnowledgeBase}>
            Add Knowledge Base
          </CreateNewButton>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-surface border-b border-gray-200 p-lg">
          <h1 className="text-2xl font-bold text-text-primary">AI Knowledge Assistant</h1>
          <p className="text-text-secondary mt-1">
            Ask questions about your documents and get instant answers
          </p>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-auto p-lg space-y-md">
          {chatHistory.map((chat, index) => (
            <motion.div
              key={index}
              className={`flex ${chat.type === 'user' ? 'justify-end' : 'justify-start'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`max-w-2xl p-md rounded-lg ${
                chat.type === 'user'
                  ? 'bg-primary text-white'
                  : chat.type === 'system'
                  ? 'bg-gray-100 text-text-secondary'
                  : 'bg-surface border border-gray-200 text-text-primary'
              }`}>
                <p className="leading-relaxed">{chat.message}</p>
                
                {chat.sources && (
                  <div className="mt-md pt-md border-t border-gray-200">
                    <p className="text-sm font-medium mb-1">Sources:</p>
                    <div className="flex flex-wrap gap-1">
                      {chat.sources.map((source, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 px-2 py-1 rounded-full"
                        >
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="bg-surface border-t border-gray-200 p-lg">
          <div className="flex space-x-md">
            <input
              type="text"
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about your documents..."
              className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20"
            />
            <button
              onClick={handleSendMessage}
              disabled={!chatMessage.trim()}
              className="px-lg py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center justify-between mt-md">
            <div className="flex space-x-md">
              <button className="flex items-center space-x-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors">
                <Upload className="w-4 h-4" />
                <span>Upload Files</span>
              </button>
              <button className="flex items-center space-x-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors">
                <LinkIcon className="w-4 h-4" />
                <span>Add URL</span>
              </button>
            </div>
            
            <p className="text-xs text-text-secondary">
              {state.knowledgeBases.length} knowledge base{state.knowledgeBases.length !== 1 ? 's' : ''} connected
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;