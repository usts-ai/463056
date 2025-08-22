import React from 'react';
import { motion } from 'framer-motion';

const QuickActions: React.FC = () => {
  const actions = [
    { 
      id: 'new-report',
      title: 'Nouveau rapport',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 2H6C4.9 2 4.01 2.9 4.01 4L4 20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM16 16H13V19H11V16H8V14H11V11H13V14H16V16ZM13 9V3.5L18.5 9H13Z" fill="white"/>
        </svg>
      ),
      color: 'bg-gradient-to-r from-blue-600 to-blue-700',
      description: 'Créer un nouveau rapport d\'expertise'
    },
    { 
      id: 'add-client',
      title: 'Ajouter un client',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 12C17.21 12 19 10.21 19 8C19 5.79 17.21 4 15 4C12.79 4 11 5.79 11 8C11 10.21 12.79 12 15 12ZM15 6C16.1 6 17 6.9 17 8C17 9.1 16.1 10 15 10C13.9 10 13 9.1 13 8C13 6.9 13.9 6 15 6ZM15 14C12.33 14 7 15.34 7 18V20H23V18C23 15.34 17.67 14 15 14ZM9 18C9.22 17.28 12.31 16 15 16C17.7 16 20.8 17.29 21 18H9ZM6 15V12H9V10H6V7H4V10H1V12H4V15H6Z" fill="white"/>
        </svg>
      ),
      color: 'bg-gradient-to-r from-green-600 to-green-700',
      description: 'Ajouter un nouveau client'
    },
    { 
      id: 'export-pdf',
      title: 'Exporter en PDF',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H8V4H20V16ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM16 12V9C16 8.45 15.55 8 15 8H13V12H15C15.55 12 16 11.55 16 11V12C16 12.55 15.55 13 15 13H14V14H16V15H13C12.45 15 12 14.55 12 14V9C12 8.45 12.45 8 13 8H15C15.55 8 16 8.45 16 9V12ZM10 8H9V12H10C10.55 12 11 11.55 11 11V9C11 8.45 10.55 8 10 8ZM10 11H9V9H10V11Z" fill="white"/>
        </svg>
      ),
      color: 'bg-gradient-to-r from-red-600 to-red-700',
      description: 'Exporter un rapport en PDF'
    },
    { 
      id: 'schedule',
      title: 'Planifier',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 4H18V2H16V4H8V2H6V4H5C3.89 4 3.01 4.9 3.01 6L3 20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.9 20.1 4 19 4ZM19 20H5V10H19V20ZM19 8H5V6H19V8ZM12 13H17V18H12V13Z" fill="white"/>
        </svg>
      ),
      color: 'bg-gradient-to-r from-purple-600 to-purple-700',
      description: 'Planifier une visite d\'expertise'
    }
  ];

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="grid grid-cols-2 sm:grid-cols-4 gap-4"
    >
      {actions.map((action, index) => (
        <motion.div
          key={action.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 + index * 0.1 }}
          whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
          className={`${action.color} rounded-xl p-4 text-white cursor-pointer transition-all`}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-2">{action.icon}</div>
            <h3 className="font-medium text-sm md:text-base mb-1">{action.title}</h3>
            <p className="text-white/80 text-xs hidden md:block">{action.description}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default QuickActions;
