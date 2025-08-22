import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ActivityChartProps {
  data: {
    name: string;
    rapports: number;
    expertises: number;
  }[];
}

const ActivityChart: React.FC<ActivityChartProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="bg-white p-6 rounded-xl shadow-sm"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800">Activité des Rapports</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <span className="w-3 h-3 bg-[#002D62] rounded-full inline-block mr-2"></span>
            <span className="text-xs text-gray-600">Rapports</span>
          </div>
          <div className="flex items-center">
            <span className="w-3 h-3 bg-[#00AEEF] rounded-full inline-block mr-2"></span>
            <span className="text-xs text-gray-600">Expertises</span>
          </div>
          <select className="text-sm border border-gray-200 rounded-md px-2 py-1 ml-2">
            <option>30 jours</option>
            <option>90 jours</option>
            <option>Cette année</option>
          </select>
        </div>
      </div>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              dy={10}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              dx={-10}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: 'none', 
                borderRadius: '8px', 
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                padding: '10px'
              }} 
            />
            <Line 
              type="monotone" 
              dataKey="rapports" 
              stroke="#002D62" 
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="expertises" 
              stroke="#00AEEF" 
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ActivityChart;
