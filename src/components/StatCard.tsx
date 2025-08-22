import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: {
    value: number;
    isPositive: boolean;
  };
  color: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  change, 
  color,
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: delay * 0.1, duration: 0.5 }}
      className="bg-white rounded-xl shadow-sm p-6 relative overflow-hidden"
    >
      <div className="flex justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold mt-1 mb-2">{value}</h3>
          
          {change && (
            <div className={`flex items-center text-xs font-medium ${change.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {change.isPositive ? (
                <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              ) : (
                <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
              <span>{Math.abs(change.value)}% depuis le mois dernier</span>
            </div>
          )}
        </div>
        
        <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${color}`}>
          {icon}
        </div>
      </div>
      
      <motion.div 
        className={`absolute right-0 bottom-0 w-32 h-24 opacity-10 ${color}`}
        initial={{ scale: 0, originX: 1, originY: 1 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay * 0.1 + 0.3, duration: 0.5 }}
        style={{ borderRadius: '100% 0 0 0' }}
      />
    </motion.div>
  );
};

export default StatCard;
