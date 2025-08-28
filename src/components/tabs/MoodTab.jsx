import React from 'react';
import { motion } from 'framer-motion';
import { moods as moodData } from '@/data/moods';

const MoodTab = ({ onSelectMood }) => (
  <motion.div
    key="mood"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
  >
    {moodData.map(mood => (
      <motion.div
        key={mood.id}
        whileHover={{ scale: 1.05 }}
        className="glass-card rounded-2xl p-4 sm:p-6 text-center cursor-pointer"
        onClick={() => onSelectMood(mood.id)}
      >
        <mood.icon className={`w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 ${mood.color}`} />
        <h3 className="text-base sm:text-lg font-semibold mb-2">{mood.label}</h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Klik untuk jelajahi perasaan ini lebih dalam.
        </p>
      </motion.div>
    ))}
  </motion.div>
);

export default MoodTab;