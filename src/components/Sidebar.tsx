import React from 'react';
import { motion } from 'framer-motion';

interface SidebarProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, setActiveItem }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: '📊' },
    { id: 'clients', label: 'Clients', icon: '👥' },
    { id: 'reports', label: 'Rapports', icon: '📝' },
    { id: 'templates', label: 'Modèles', icon: '📑' },
    { id: 'export', label: 'Exportation', icon: '📤' },
    { id: 'settings', label: 'Paramètres', icon: '⚙️' },
  ];

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-[#002D62] text-white w-64 flex-shrink-0 h-screen shadow-lg overflow-y-auto hidden md:block"
    >
      <div className="p-5">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center mb-8"
        >
          <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center mr-3">
            <span className="text-[#002D62] text-lg font-bold">BI</span>
          </div>
          <h2 className="text-xl font-semibold">BâtiExpert</h2>
        </motion.div>

        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 * (index + 1) }}
            >
              <button
                onClick={() => setActiveItem(item.id)}
                className={`flex items-center w-full p-3 rounded-lg text-left transition-all duration-200 ${
                  activeItem === item.id
                    ? 'bg-white/10 font-medium'
                    : 'hover:bg-white/5'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                <span>{item.label}</span>
                {activeItem === item.id && (
                  <motion.div
                    layoutId="activeSidebar"
                    className="ml-auto w-1.5 h-5 bg-white rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
