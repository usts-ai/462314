import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaUserAlt, FaVideo, FaPhoneAlt } from 'react-icons/fa';
import Card from '../common/Card';

interface Appointment {
  id: number;
  client: string;
  date: string;
  time: string;
  purpose: string;
  type: 'visio' | 'présentiel' | 'téléphone';
}

const appointments: Appointment[] = [
  {
    id: 1,
    client: 'M. et Mme Bertrand',
    date: "Aujourd'hui",
    time: '14:30',
    purpose: 'Signature acte de vente',
    type: 'présentiel'
  },
  {
    id: 2,
    client: 'Mme Sophie Laurent',
    date: "Aujourd'hui",
    time: '16:45',
    purpose: 'Consultation succession',
    type: 'visio'
  },
  {
    id: 3,
    client: 'M. Pierre Moreau',
    date: 'Demain',
    time: '09:15',
    purpose: 'Préparation donation',
    type: 'téléphone'
  }
];

const typeIcons = {
  'visio': <FaVideo className="text-blue-600" />,
  'présentiel': <FaUserAlt className="text-green-600" />,
  'téléphone': <FaPhoneAlt className="text-purple-600" />
};

const UpcomingAppointments: React.FC = () => {
  return (
    <Card className="h-full">
      <div className="flex justify-between items-center mb-5">
        <div className="flex items-center">
          <div className="mr-3 rounded-full bg-blue-50 p-2">
            <FaCalendarAlt className="text-primary" />
          </div>
          <h3 className="font-medium text-gray-900 text-lg">Rendez-vous à venir</h3>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm font-medium text-primary hover:underline"
        >
          Voir agenda complet
        </motion.button>
      </div>

      <div className="space-y-4">
        {appointments.map((appointment, index) => (
          <motion.div
            key={appointment.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="p-4 rounded-lg border border-gray-100 hover:shadow-sm cursor-pointer transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">{typeIcons[appointment.type]}</div>
                <div className="ml-3">
                  <h4 className="font-medium text-gray-900">{appointment.client}</h4>
                  <p className="text-sm text-gray-600 mt-0.5">{appointment.purpose}</p>
                  <div className="flex items-center mt-1.5">
                    <div className="flex items-center text-xs text-gray-500">
                      <FaCalendarAlt className="mr-1" size={10} />
                      <span>{appointment.date}</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-500 ml-3">
                      <FaClock className="mr-1" size={10} />
                      <span>{appointment.time}</span>
                    </div>
                  </div>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary text-white"
              >
                {appointment.type === 'visio' ? 'Rejoindre' : 'Détails'}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 flex justify-center">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 border border-dashed border-gray-300 rounded-md text-sm text-gray-500 hover:border-primary hover:text-primary flex items-center justify-center w-full"
        >
          <FaCalendarAlt className="mr-2" size={12} />
          Programmer un nouveau rendez-vous
        </motion.button>
      </div>
    </Card>
  );
};

export default UpcomingAppointments;
