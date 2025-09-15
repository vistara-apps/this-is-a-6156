import React from 'react';
import { motion } from 'framer-motion';

const AppShell = ({ children, variant = 'default' }) => {
  return (
    <motion.div 
      className={`min-h-screen bg-bg ${variant === 'minimal' ? 'p-0' : 'antialiased'}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
};

export default AppShell;