import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const CreateNewButton = ({ onClick, children, variant = 'primary', iconOnly = false }) => {
  const baseClasses = "flex items-center justify-center space-x-2 rounded-lg font-medium transition-all duration-200 hover:scale-105 active:scale-95";
  
  const variantClasses = {
    primary: "bg-primary text-white hover:bg-opacity-90 shadow-md",
    secondary: "bg-surface text-text-primary border border-gray-200 hover:bg-gray-50 shadow-sm",
    iconOnly: "bg-primary text-white hover:bg-opacity-90 shadow-md p-3"
  };

  const sizeClasses = iconOnly ? "p-3" : "px-lg py-3";

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses}`}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Plus className="w-5 h-5" />
      {!iconOnly && <span>{children}</span>}
    </motion.button>
  );
};

export default CreateNewButton;