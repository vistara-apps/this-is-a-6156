import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const IntegrationStatusBadge = ({ status, variant = 'connected' }) => {
  const statusConfig = {
    connected: {
      icon: CheckCircle,
      text: 'Active',
      className: 'bg-green-100 text-green-700'
    },
    disconnected: {
      icon: XCircle,
      text: 'Inactive',
      className: 'bg-gray-100 text-gray-600'
    },
    error: {
      icon: AlertCircle,
      text: 'Error',
      className: 'bg-red-100 text-red-700'
    },
    active: {
      icon: CheckCircle,
      text: 'Active',
      className: 'bg-green-100 text-green-700'
    }
  };

  const config = statusConfig[status] || statusConfig.disconnected;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config.className}`}>
      <Icon className="w-3 h-3" />
      <span>{config.text}</span>
    </span>
  );
};

export default IntegrationStatusBadge;