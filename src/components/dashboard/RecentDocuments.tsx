import React from 'react';
import { motion } from 'framer-motion';
import { FaFileAlt, FaFileInvoice, FaFileSignature, FaFileContract } from 'react-icons/fa';
import Card from '../common/Card';

const documentTypes = {
  'acte': { icon: <FaFileAlt className="text-blue-600" />, bg: 'bg-blue-100' },
  'signature': { icon: <FaFileSignature className="text-green-600" />, bg: 'bg-green-100' },
  'contrat': { icon: <FaFileContract className="text-purple-600" />, bg: 'bg-purple-100' },
  'facture': { icon: <FaFileInvoice className="text-orange-600" />, bg: 'bg-orange-100' }
};

interface Document {
  id: number;
  title: string;
  type: keyof typeof documentTypes;
  date: string;
  client: string;
  status: 'En attente' | 'Traité' | 'Signé' | 'Archivé';
}

const documents: Document[] = [
  {
    id: 1,
    title: 'Acte de vente - Appartement Paris 8',
    type: 'acte',
    date: '12/08/2025',
    client: 'M. et Mme Dubois',
    status: 'En attente'
  },
  {
    id: 2,
    title: 'Contrat de mariage',
    type: 'contrat',
    date: '10/08/2025',
    client: 'M. Martin & Mme Bernard',
    status: 'Signé'
  },
  {
    id: 3,
    title: 'Succession Legrand',
    type: 'acte',
    date: '09/08/2025',
    client: 'Famille Legrand',
    status: 'Traité'
  },
  {
    id: 4,
    title: 'Acte de donation',
    type: 'signature',
    date: '07/08/2025',
    client: 'M. Lambert',
    status: 'En attente'
  },
  {
    id: 5,
    title: 'Facture - Services notariaux',
    type: 'facture',
    date: '05/08/2025',
    client: 'SCI Montevideo',
    status: 'Archivé'
  }
];

const statusColors = {
  'En attente': 'bg-yellow-100 text-yellow-800',
  'Traité': 'bg-blue-100 text-blue-800',
  'Signé': 'bg-green-100 text-green-800',
  'Archivé': 'bg-gray-100 text-gray-800'
};

const RecentDocuments: React.FC = () => {
  return (
    <Card className="h-full">
      <div className="flex justify-between items-center mb-5">
        <h3 className="font-medium text-gray-900 text-lg">Documents récents</h3>
        <button className="text-sm font-medium text-primary hover:underline">
          Voir tout
        </button>
      </div>

      <div className="overflow-hidden">
        <div className="-mx-6 overflow-x-auto">
          <div className="align-middle inline-block min-w-full">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Document
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {documents.map((doc, index) => (
                  <motion.tr 
                    key={doc.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    className="cursor-pointer"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`flex-shrink-0 h-8 w-8 rounded-md ${documentTypes[doc.type].bg} flex items-center justify-center`}>
                          {documentTypes[doc.type].icon}
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
                            {doc.title}
                          </div>
                          <div className="text-xs text-gray-500">
                            {doc.type.charAt(0).toUpperCase() + doc.type.slice(1)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{doc.client}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{doc.date}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${statusColors[doc.status]}`}>
                        {doc.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default RecentDocuments;
