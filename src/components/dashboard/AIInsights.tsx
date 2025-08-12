import React from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaChartLine, FaChartPie, FaFileAlt, FaLightbulb } from 'react-icons/fa';
import Card from '../common/Card';

const AIInsights: React.FC = () => {
  const insightItems = [
    {
      icon: <FaChartLine className="text-primary" />,
      title: "Analyse prédictive",
      description: "Estimation de l'évolution des dossiers immobiliers pour le prochain trimestre basée sur les tendances actuelles.",
      value: "+12% prévus",
      color: "bg-blue-50"
    },
    {
      icon: <FaChartPie className="text-green-600" />,
      title: "Classification des actes",
      description: "Répartition automatique de vos actes par catégorie et complexité pour une meilleure organisation.",
      value: "85% de précision",
      color: "bg-green-50"
    },
    {
      icon: <FaFileAlt className="text-amber-600" />,
      title: "Détection d'anomalies",
      description: "3 incohérences potentielles détectées dans les derniers documents traités.",
      value: "À vérifier",
      color: "bg-amber-50"
    }
  ];
  
  return (
    <Card className="h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="rounded-lg bg-primary/10 p-2 mr-3">
            <FaBrain className="text-primary text-xl" />
          </div>
          <h3 className="font-medium text-gray-900 text-lg">Analyses IA</h3>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm bg-primary/10 text-primary font-medium py-1 px-3 rounded-full"
        >
          Voir toutes les analyses
        </motion.button>
      </div>

      <div className="space-y-4">
        {insightItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className={`p-4 rounded-lg border border-gray-100 ${item.color} cursor-pointer`}
          >
            <div className="flex items-start">
              <div className="mr-3 mt-1">
                {item.icon}
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                <div className="mt-2 flex items-center">
                  <FaLightbulb className="text-amber-500 mr-1.5" size={12} />
                  <span className="text-xs font-semibold">{item.value}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-4 bg-gradient-to-r from-primary to-primary/80 text-white p-4 rounded-lg"
        >
          <h4 className="font-medium">Analyse IA approfondie</h4>
          <p className="text-sm text-white/80 mt-1">
            Débloquez des analyses avancées basées sur l'IA pour améliorer l'efficacité de votre étude notariale.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-3 bg-white text-primary text-sm font-medium py-1.5 px-4 rounded-md"
          >
            Activer
          </motion.button>
        </motion.div>
      </div>
    </Card>
  );
};

export default AIInsights;
