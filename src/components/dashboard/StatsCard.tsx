import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';

interface StatsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  change?: {
    value: string;
    positive: boolean;
  };
  color?: string;
  delay?: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  icon, 
  change, 
  color = 'bg-blue-50',
  delay = 0
}) => {
  return (
    <Card className="relative overflow-hidden" animate={false}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className="flex items-start"
      >
        <div className={`flex items-center justify-center rounded-xl w-12 h-12 ${color}`}>
          {icon}
        </div>
        
        <div className="ml-4 flex-1">
          <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
          <div className="mt-1 flex items-baseline">
            <p className="text-2xl font-semibold">{value}</p>
            
            {change && (
              <span className={`ml-2 text-xs font-medium flex items-center ${
                change.positive ? 'text-green-600' : 'text-red-600'
              }`}>
                {change.positive ? '↑' : '↓'} {change.value}
              </span>
            )}
          </div>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        transition={{ duration: 0.8, delay: delay + 0.2 }}
        viewport={{ once: true }}
        className="absolute bottom-0 right-0 -mb-4 -mr-4 w-24 h-24 rounded-full"
        style={{ background: `currentColor` }}
      />
    </Card>
  );
};

export default StatsCard;
