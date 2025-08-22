import React from 'react';
import { motion } from 'framer-motion';

interface Template {
  id: string;
  title: string;
  category: string;
  usageCount: number;
  lastUsed: string;
}

interface RecentTemplatesProps {
  templates: Template[];
}

const RecentTemplates: React.FC<RecentTemplatesProps> = ({ templates }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="bg-white rounded-xl shadow-sm p-6"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800">Modèles de rapports récents</h2>
        <button className="text-sm text-blue-600 hover:text-blue-800 transition-colors">
          Tous les modèles
        </button>
      </div>

      <div className="space-y-4 mt-4">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * (index + 1) }}
            className="p-4 border border-gray-100 rounded-lg hover:shadow-md transition-shadow flex items-center justify-between"
          >
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 2H6C4.9 2 4.01 2.9 4.01 4L4 20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM16 18H8V16H16V18ZM16 14H8V12H16V14ZM13 9V3.5L18.5 9H13Z" fill="#0066CC"/>
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-gray-800">{template.title}</h3>
                <p className="text-sm text-gray-500">{template.category}</p>
              </div>
            </div>
            <div>
              <div className="text-right">
                <span className="text-sm font-medium text-gray-700">Utilisé {template.usageCount} fois</span>
                <p className="text-xs text-gray-500">Dernier usage: {template.lastUsed}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-6 w-full py-3 bg-[#002D62] text-white rounded-lg flex items-center justify-center font-medium hover:bg-[#00224A] transition-colors"
      >
        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Créer un nouveau modèle
      </motion.button>
    </motion.div>
  );
};

export default RecentTemplates;
