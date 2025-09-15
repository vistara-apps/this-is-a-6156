import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus, Save, Play, Square, Circle, ArrowRight } from 'lucide-react';

const WorkflowBuilderCanvas = ({ selectedNode, setSelectedNode, variant = 'gridEnabled' }) => {
  const [nodes, setNodes] = useState([
    {
      id: '1',
      type: 'trigger',
      position: { x: 100, y: 100 },
      data: { label: 'Gmail Email Received', icon: '📧' }
    },
    {
      id: '2',
      type: 'action',
      position: { x: 400, y: 100 },
      data: { label: 'Extract Key Information', icon: '🤖' }
    },
    {
      id: '3',
      type: 'condition',
      position: { x: 700, y: 100 },
      data: { label: 'Is Urgent?', icon: '❓' }
    }
  ]);

  const [connections, setConnections] = useState([
    { from: '1', to: '2' },
    { from: '2', to: '3' }
  ]);

  const [draggedNode, setDraggedNode] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const nodeTypes = [
    { type: 'trigger', label: 'Trigger', icon: '⚡', color: 'bg-blue-100 border-blue-300' },
    { type: 'action', label: 'Action', icon: '🔧', color: 'bg-green-100 border-green-300' },
    { type: 'condition', label: 'Condition', icon: '❓', color: 'bg-yellow-100 border-yellow-300' },
    { type: 'ai-agent', label: 'AI Agent', icon: '🤖', color: 'bg-purple-100 border-purple-300' }
  ];

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };

  const handleNodeDragStart = (e, node) => {
    setDraggedNode(node);
    const rect = e.target.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleCanvasMouseMove = (e) => {
    if (draggedNode) {
      const canvasRect = e.currentTarget.getBoundingClientRect();
      const newPosition = {
        x: e.clientX - canvasRect.left - dragOffset.x,
        y: e.clientY - canvasRect.top - dragOffset.y
      };
      
      setNodes(nodes.map(node => 
        node.id === draggedNode.id 
          ? { ...node, position: newPosition }
          : node
      ));
    }
  };

  const handleMouseUp = () => {
    setDraggedNode(null);
  };

  const addNewNode = (type) => {
    const newNode = {
      id: Date.now().toString(),
      type: type.type,
      position: { x: 200, y: 200 },
      data: { 
        label: `New ${type.label}`, 
        icon: type.icon 
      }
    };
    setNodes([...nodes, newNode]);
  };

  return (
    <div className="h-full flex flex-col bg-bg">
      {/* Toolbar */}
      <div className="bg-surface border-b border-gray-200 p-md flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-semibold text-text-primary">Workflow Builder</h1>
          <div className="flex items-center space-x-2">
            {nodeTypes.map((type) => (
              <button
                key={type.type}
                onClick={() => addNewNode(type)}
                className="flex items-center space-x-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm"
              >
                <span>{type.icon}</span>
                <span>{type.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-opacity-90 transition-colors">
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors">
            <Play className="w-4 h-4" />
            <span>Run</span>
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div 
        className="flex-1 relative overflow-hidden"
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleMouseUp}
        style={{
          backgroundImage: variant === 'gridEnabled' 
            ? 'radial-gradient(circle, #e5e7eb 1px, transparent 1px)'
            : 'none',
          backgroundSize: variant === 'gridEnabled' ? '20px 20px' : 'auto'
        }}
      >
        {/* Connection Lines */}
        <svg className="absolute inset-0 pointer-events-none z-10">
          {connections.map((connection, index) => {
            const fromNode = nodes.find(n => n.id === connection.from);
            const toNode = nodes.find(n => n.id === connection.to);
            if (!fromNode || !toNode) return null;

            const startX = fromNode.position.x + 120;
            const startY = fromNode.position.y + 40;
            const endX = toNode.position.x;
            const endY = toNode.position.y + 40;

            return (
              <motion.line
                key={index}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke="#6366f1"
                strokeWidth={2}
                markerEnd="url(#arrowhead)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />
            );
          })}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#6366f1" />
            </marker>
          </defs>
        </svg>

        {/* Nodes */}
        {nodes.map((node) => {
          const nodeTypeConfig = nodeTypes.find(t => t.type === node.type) || nodeTypes[0];
          const isSelected = selectedNode?.id === node.id;
          
          return (
            <motion.div
              key={node.id}
              className={`absolute w-30 bg-surface border-2 rounded-lg p-md cursor-pointer shadow-card hover:shadow-lg transition-all ${
                nodeTypeConfig.color
              } ${isSelected ? 'ring-2 ring-primary ring-opacity-50' : ''}`}
              style={{
                left: node.position.x,
                top: node.position.y,
                width: '240px'
              }}
              onClick={() => handleNodeClick(node)}
              onMouseDown={(e) => handleNodeDragStart(e, node)}
              whileHover={{ scale: 1.02 }}
              whileDrag={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{node.data.icon}</div>
                <div className="flex-1">
                  <h3 className="font-medium text-text-primary text-sm">{node.data.label}</h3>
                  <p className="text-xs text-text-secondary capitalize">{node.type}</p>
                </div>
              </div>
              
              {/* Connection Points */}
              <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-primary rounded-full border-2 border-white"></div>
              <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-gray-300 rounded-full border-2 border-white"></div>
            </motion.div>
          );
        })}

        {/* Empty State */}
        {nodes.length === 0 && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Start Building</h3>
              <p className="text-text-secondary max-w-md">
                Add your first node to begin creating your workflow
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WorkflowBuilderCanvas;