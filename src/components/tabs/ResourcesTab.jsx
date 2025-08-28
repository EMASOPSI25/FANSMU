import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Phone, MessageCircle, Users, BookOpen, ExternalLink } from 'lucide-react';
import { resources } from '@/data/resources';

const ResourcesTab = () => (
  <motion.div
    key="resources"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="space-y-6"
  >
    <div className="glass-card rounded-2xl p-6 border-l-4 border-red-400">
      <h2 className="text-xl font-bold text-red-600 mb-4 flex items-center">
        <AlertTriangle className="w-6 h-6 mr-2" />
        Bantuan Darurat
      </h2>
      <p className="text-slate-700 mb-4">
        Jika kamu merasa dalam bahaya atau memiliki pikiran untuk menyakiti diri sendiri, 
        segera hubungi layanan darurat:
      </p>
      <div className="flex flex-wrap gap-4">
        <Button className="emergency-button">
          <Phone className="w-4 h-4 mr-2" />
          119 ext 8
        </Button>
        <Button className="emergency-button">
          <Phone className="w-4 h-4 mr-2" />
          IGD Terdekat
        </Button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {resources.map((resource, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="resource-card"
        >
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
              {resource.type === 'emergency' && <Phone className="w-6 h-6 text-white" />}
              {resource.type === 'counseling' && <MessageCircle className="w-6 h-6 text-white" />}
              {resource.type === 'community' && <Users className="w-6 h-6 text-white" />}
              {resource.type === 'professional' && <BookOpen className="w-6 h-6 text-white" />}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
              <p className="text-slate-600 mb-4">{resource.description}</p>
              <div className="flex items-center space-x-4">
                {resource.phone && (
                  <Button variant="outline" size="sm" onClick={() => window.open(`tel:${resource.phone}`)}>
                    <Phone className="w-4 h-4 mr-1" /> {resource.phone}
                  </Button>
                )}
                {resource.website && (
                  <Button variant="outline" size="sm" onClick={() => window.open(`https://${resource.website}`, '_blank')}>
                    <ExternalLink className="w-4 h-4 mr-1" /> Kunjungi
                  </Button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    <div className="glass-card rounded-2xl p-6">
      <h3 className="text-xl font-semibold mb-4 flex items-center">
        <BookOpen className="w-6 h-6 mr-2 text-teal-500" />
        Psikoedukasi
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
          <h4 className="font-semibold text-blue-800 mb-2">Apa itu Kecemasan?</h4>
          <p className="text-sm text-blue-700">Kecemasan adalah respons alami tubuh terhadap stres. Pelajari cara mengenali dan mengelolanya.</p>
        </div>
        <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
          <h4 className="font-semibold text-green-800 mb-2">Teknik Coping</h4>
          <p className="text-sm text-green-700">Berbagai strategi untuk menghadapi emosi negatif dan membangun resiliensi mental.</p>
        </div>
        <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
          <h4 className="font-semibold text-purple-800 mb-2">Kapan Mencari Bantuan</h4>
          <p className="text-sm text-purple-700">Tanda-tanda bahwa kamu perlu bantuan profesional dan cara mencari dukungan yang tepat.</p>
        </div>
      </div>
    </div>
  </motion.div>
);

export default ResourcesTab;