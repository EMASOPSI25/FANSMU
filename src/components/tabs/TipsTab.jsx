import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Sparkles } from 'lucide-react';
import { tipsData } from '@/data/tips'; 
import { Button } from '@/components/ui/button';

const TipsTab = ({ onRequestTips }) => (
  <motion.div
    key="tips"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
  >
    <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-2">Kumpulan Tips Praktis</h2>
        <p className="text-slate-600 dark:text-slate-400">Temukan cara sederhana untuk merawat kesehatan mentalmu setiap hari.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {tipsData.map((tip, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass-card rounded-2xl p-6 flex flex-col"
        >
          <div className="flex items-start space-x-4 mb-4">
            <div className={`w-12 h-12 ${tip.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
              <tip.icon className={`w-6 h-6 ${tip.iconColor}`} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">{tip.title}</h3>
              <span className={`inline-block px-3 py-1 ${tip.bgColor} ${tip.textColor} rounded-full text-xs font-medium`}>
                {tip.category}
              </span>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300 text-sm flex-grow">{tip.description}</p>
        </motion.div>
      ))}
    </div>
    <div className="text-center">
        <Button onClick={onRequestTips} size="lg" className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white rounded-full">
            <Sparkles className="w-5 h-5 mr-2" /> Minta Tips Khusus dari Karuna
        </Button>
    </div>
  </motion.div>
);

export default TipsTab;