import React from 'react';
import { motion } from 'framer-motion';
import { FaFileAlt, FaUsers, FaCalendarAlt, FaBrain } from 'react-icons/fa';

import StatsCard from '../components/dashboard/StatsCard';
import ActivityChart from '../components/dashboard/ActivityChart';
import RecentDocuments from '../components/dashboard/RecentDocuments';
import AIInsights from '../components/dashboard/AIInsights';
import UpcomingAppointments from '../components/dashboard/UpcomingAppointments';

const Dashboard: React.FC = () => {
  return (
    <div className="flex-1 py-10 px-4 sm:px-6 lg:pl-64 lg:pr-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête du dashboard */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
            <p className="mt-1 text-sm text-gray-600">
              Bienvenue sur votre espace sécurisé NotaireSécure, Me Dupont. Voici un aperçu de votre activité.
            </p>
          </motion.div>
        </div>

        {/* Cartes statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatsCard
            title="Documents traités"
            value="253"
            icon={<FaFileAlt className="text-blue-600" size={18} />}
            change={{ value: "12%", positive: true }}
            color="bg-blue-50"
            delay={0.1}
          />
          <StatsCard
            title="Clients actifs"
            value="86"
            icon={<FaUsers className="text-green-600" size={18} />}
            change={{ value: "5%", positive: true }}
            color="bg-green-50"
            delay={0.2}
          />
          <StatsCard
            title="Rendez-vous prévus"
            value="12"
            icon={<FaCalendarAlt className="text-amber-600" size={18} />}
            color="bg-amber-50"
            delay={0.3}
          />
          <StatsCard
            title="Analyses IA"
            value="32"
            icon={<FaBrain className="text-purple-600" size={18} />}
            change={{ value: "18%", positive: true }}
            color="bg-purple-50"
            delay={0.4}
          />
        </div>

        {/* Graphique d'activité et documents récents */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <ActivityChart />
          </div>
          <div>
            <AIInsights />
          </div>
        </div>

        {/* Documents récents et rendez-vous */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <RecentDocuments />
          </div>
          <div>
            <UpcomingAppointments />
          </div>
        </div>
        
        {/* Section de bienvenue avec animation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl p-6"
        >
          <div className="md:flex items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold">Découvrez les nouvelles fonctionnalités</h2>
              <p className="text-white/80 mt-2 max-w-2xl">
                Améliorez l'efficacité de votre étude notariale grâce aux outils d'intelligence artificielle 
                de NotaireSécure. Analysez des documents, détectez des anomalies et obtenez des insights 
                stratégiques sur votre activité.
              </p>
            </div>
            <div className="flex space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary font-medium py-2 px-4 rounded-md"
              >
                En savoir plus
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-white text-white font-medium py-2 px-4 rounded-md"
              >
                Voir la démo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
