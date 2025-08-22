import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import ActivityChart from '../components/ActivityChart';
import RecentClients from '../components/RecentClients';
import RecentTemplates from '../components/RecentTemplates';
import QuickActions from '../components/QuickActions';
import Footer from '../components/Footer';
import { activityData, clientsData, templatesData, statisticsData } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [activeItem, setActiveItem] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar for desktop */}
      <div className="hidden md:block">
        <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          exit={{ x: -300 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 md:hidden"
        >
          <div className="absolute inset-0 bg-black/50" onClick={toggleSidebar} />
          <div className="absolute top-0 left-0 bottom-0 w-64 bg-[#002D62]">
            <Sidebar activeItem={activeItem} setActiveItem={(item) => {
              setActiveItem(item);
              setSidebarOpen(false);
            }} />
          </div>
        </motion.div>
      )}

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-y-auto">
        <Header toggleSidebar={toggleSidebar} />

        <main className="flex-1 p-4 md:p-6">
          <div className="container mx-auto">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Tableau de bord</h1>
              <p className="text-gray-500 mb-6">Bienvenue, Jean Dupont. Voici un aperçu de votre activité.</p>
            </motion.div>

            {/* Quick Actions */}
            <div className="mb-6">
              <QuickActions />
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
              {statisticsData.map((stat, index) => (
                <StatCard
                  key={stat.title}
                  title={stat.title}
                  value={stat.value}
                  icon={stat.icon}
                  change={stat.change}
                  color={stat.color}
                  delay={index}
                />
              ))}
            </div>
            
            {/* Activity Chart */}
            <div className="mb-6">
              <ActivityChart data={activityData} />
            </div>
            
            {/* Recent Clients and Templates */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2">
                <RecentClients clients={clientsData} />
              </div>
              <div>
                <RecentTemplates templates={templatesData} />
              </div>
            </div>
            
            {/* Property Image Section */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="bg-white p-6 rounded-xl shadow-sm mb-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-800">Projets récents</h2>
                <button className="text-sm text-blue-600 hover:text-blue-800 transition-colors">
                  Voir tous les projets
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative pb-[60%]">
                    <img 
                      src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=800&h=600&auto=format&fit=crop" 
                      alt="Immeuble de bureaux moderne" 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-1">Immeuble de bureaux, 75008</h3>
                    <p className="text-sm text-gray-600">Expertise complète - Livraison : 25/08/2025</p>
                  </div>
                </div>

                <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative pb-[60%]">
                    <img 
                      src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&h=600&auto=format&fit=crop" 
                      alt="Résidence de luxe" 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-1">Résidence de luxe, 92200</h3>
                    <p className="text-sm text-gray-600">Évaluation pour vente - Livraison : 22/08/2025</p>
                  </div>
                </div>

                <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative pb-[60%]">
                    <img 
                      src="https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?q=80&w=800&h=600&auto=format&fit=crop" 
                      alt="Local commercial" 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-1">Local commercial, 69002</h3>
                    <p className="text-sm text-gray-600">Constat avant travaux - Livraison : 20/08/2025</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
