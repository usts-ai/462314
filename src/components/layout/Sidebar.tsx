import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaFileAlt, FaUsers, FaRegChartBar, FaCalendarAlt, FaComments, FaCog, FaLock, FaBrain } from 'react-icons/fa';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active = false, onClick }) => (
  <motion.li
    whileHover={{ x: 6 }}
    whileTap={{ scale: 0.98 }}
    className={`flex items-center px-4 py-3 rounded-lg cursor-pointer mb-1 ${
      active ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'
    }`}
    onClick={onClick}
  >
    <div className={`mr-3 ${active ? 'text-white' : 'text-primary'}`}>{icon}</div>
    <span className="font-medium">{label}</span>
    {active && (
      <motion.div
        layoutId="activeTab"
        className="ml-auto w-1.5 h-5 bg-white rounded-full"
      />
    )}
  </motion.li>
);

const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', icon: <FaHome size={18} />, label: 'Tableau de bord' },
    { id: 'documents', icon: <FaFileAlt size={18} />, label: 'Documents' },
    { id: 'clients', icon: <FaUsers size={18} />, label: 'Clients' },
    { id: 'ai', icon: <FaBrain size={18} />, label: 'Analyses IA' },
    { id: 'stats', icon: <FaRegChartBar size={18} />, label: 'Statistiques' },
    { id: 'calendar', icon: <FaCalendarAlt size={18} />, label: 'Rendez-vous' },
    { id: 'messages', icon: <FaComments size={18} />, label: 'Messages' }
  ];

  return (
    <aside className="hidden lg:block w-64 min-h-screen bg-white border-r border-gray-200 fixed left-0 top-0 pt-20">
      <div className="px-3 py-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ul>
            {menuItems.map((item) => (
              <SidebarItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeItem === item.id}
                onClick={() => setActiveItem(item.id)}
              />
            ))}
          </ul>
        </motion.div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-xs uppercase text-gray-500 font-semibold px-4 mb-3">
            Paramètres
          </h3>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <ul>
              <SidebarItem 
                icon={<FaCog size={18} />} 
                label="Configuration" 
                onClick={() => setActiveItem('settings')}
                active={activeItem === 'settings'}
              />
              <SidebarItem 
                icon={<FaLock size={18} />} 
                label="Sécurité" 
                onClick={() => setActiveItem('security')}
                active={activeItem === 'security'}
              />
            </ul>
          </motion.div>
        </div>
        
        <div className="absolute bottom-8 left-0 right-0 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-gray-100 rounded-lg p-4 text-center"
          >
            <div className="text-xs font-medium text-gray-500 mb-1">Espace de stockage</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '68%' }}></div>
            </div>
            <div className="text-sm text-gray-700">6.8 Go / 10 Go</div>
          </motion.div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
