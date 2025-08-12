import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaSearch, FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="mr-2 flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-white font-bold">
              NS
            </div>
            <span className="text-xl font-bold text-primary hidden md:block">NotaireSécure</span>
          </motion.div>
        </div>

        {/* Menu pour desktop */}
        <div className="hidden md:flex items-center space-x-8">
          <nav>
            <ul className="flex space-x-6">
              <motion.li 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="font-medium text-gray-800 hover:text-primary cursor-pointer"
              >
                Tableau de bord
              </motion.li>
              <motion.li 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="font-medium text-gray-800 hover:text-primary cursor-pointer"
              >
                Documents
              </motion.li>
              <motion.li 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="font-medium text-gray-800 hover:text-primary cursor-pointer"
              >
                Clients
              </motion.li>
              <motion.li 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="font-medium text-gray-800 hover:text-primary cursor-pointer"
              >
                Analyses IA
              </motion.li>
            </ul>
          </nav>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 text-gray-600 cursor-pointer hover:bg-gray-200"
          >
            <FaSearch size={16} />
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 text-gray-600 cursor-pointer hover:bg-gray-200"
          >
            <FaBell size={16} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="hidden md:flex items-center cursor-pointer"
          >
            <FaUserCircle size={22} className="text-primary mr-2" />
            <span className="font-medium text-sm">Me Dupont</span>
          </motion.div>

          {/* Bouton burger pour mobile */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-gray-100"
          >
            {isMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </motion.button>
        </div>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white border-t border-gray-200 py-4"
        >
          <nav className="container mx-auto px-4">
            <ul className="space-y-4">
              <li className="py-2 font-medium text-gray-800 hover:text-primary">
                Tableau de bord
              </li>
              <li className="py-2 font-medium text-gray-800 hover:text-primary">
                Documents
              </li>
              <li className="py-2 font-medium text-gray-800 hover:text-primary">
                Clients
              </li>
              <li className="py-2 font-medium text-gray-800 hover:text-primary">
                Analyses IA
              </li>
              <li className="py-2 font-medium text-gray-800 hover:text-primary">
                <div className="flex items-center space-x-3">
                  <FaSearch size={16} />
                  <span>Rechercher</span>
                </div>
              </li>
              <li className="py-2 font-medium text-gray-800 hover:text-primary">
                <div className="flex items-center space-x-3">
                  <FaBell size={16} />
                  <span>Notifications</span>
                </div>
              </li>
              <li className="py-2 font-medium text-gray-800 hover:text-primary">
                <div className="flex items-center space-x-3">
                  <FaUserCircle size={16} />
                  <span>Me Dupont</span>
                </div>
              </li>
            </ul>
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
