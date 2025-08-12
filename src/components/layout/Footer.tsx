import React from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaLinkedinIn, FaFacebookF, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaTwitter />, href: "#", label: "Twitter" },
    { icon: <FaLinkedinIn />, href: "#", label: "LinkedIn" },
    { icon: <FaFacebookF />, href: "#", label: "Facebook" },
  ];

  return (
    <footer className="bg-primary text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Section À propos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="mb-4 flex items-center">
              <div className="mr-2 flex items-center justify-center w-8 h-8 rounded-md bg-white text-primary font-bold text-sm">
                NS
              </div>
              <span className="text-lg font-bold">NotaireSécure</span>
            </div>
            <p className="text-gray-300 mb-4 text-sm">
              Solution SaaS sécurisée pour la profession notariale, permettant la transmission sécurisée d'actes et de données personnelles, avec des fonctionnalités avancées d'IA.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  aria-label={link.label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Section Liens rapides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">Fonctionnalités</a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">Tarification</a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">Témoignages</a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">FAQ</a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">Centre d'aide</a>
              </li>
            </ul>
          </motion.div>

          {/* Section Légal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Informations légales</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">Conditions d'utilisation</a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">Politique de confidentialité</a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">Mentions légales</a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">Conformité RGPD</a>
              </li>
              <li>
                <a href="#" className="hover:text-white hover:underline transition-colors">Sécurité des données</a>
              </li>
            </ul>
          </motion.div>

          {/* Section Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Nous contacter</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center">
                <FaMapMarkerAlt className="mr-3 text-gray-400" />
                <span>123 Avenue des Notaires, 75008 Paris</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-3 text-gray-400" />
                <span>01 23 45 67 89</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-3 text-gray-400" />
                <span>contact@notairesecure.fr</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              © {currentYear} NotaireSécure. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white">Accessibilité</a>
              <a href="#" className="hover:text-white">Cookies</a>
              <a href="#" className="hover:text-white">Plan du site</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
