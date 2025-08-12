import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../common/Card';

const data = [
  { name: 'Lun', value: 12 },
  { name: 'Mar', value: 19 },
  { name: 'Mer', value: 15 },
  { name: 'Jeu', value: 25 },
  { name: 'Ven', value: 28 },
  { name: 'Sam', value: 21 },
  { name: 'Dim', value: 14 }
];

const ActivityChart: React.FC = () => {
  return (
    <Card className="h-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="font-medium text-gray-900 text-lg">Activité récente</h3>
          <p className="text-gray-500 text-sm">Documents traités par jour</p>
        </div>
        <select className="text-sm border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-20">
          <option>7 derniers jours</option>
          <option>30 derniers jours</option>
          <option>3 derniers mois</option>
        </select>
      </div>
      
      <div className="h-64">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#002D62" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#002D62" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} width={30} />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: 'none',
                  borderRadius: '8px', 
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
                }}
                labelStyle={{ 
                  fontWeight: 600, 
                  color: '#333' 
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#002D62"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorValue)"
                activeDot={{ r: 6, stroke: '#002D62', strokeWidth: 2, fill: '#fff' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
      
      <div className="mt-4 flex justify-between">
        <div className="text-center">
          <p className="text-gray-500 text-xs">Total hebdomadaire</p>
          <p className="font-semibold text-gray-800">134 documents</p>
        </div>
        <div className="text-center">
          <p className="text-gray-500 text-xs">Moyenne par jour</p>
          <p className="font-semibold text-gray-800">19.1 documents</p>
        </div>
        <div className="text-center">
          <p className="text-gray-500 text-xs">Évolution</p>
          <p className="font-semibold text-green-600">+12.3%</p>
        </div>
      </div>
    </Card>
  );
};

export default ActivityChart;
