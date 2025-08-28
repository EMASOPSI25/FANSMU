import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Header = () => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center mb-6 sm:mb-8"
  >
    <div className="flex items-center justify-center mb-4">
      <div className="relative">
        <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center">
          <Heart className="w-8 h-8 text-white" />
        </div>
        <div className="pulse-ring"></div>
      </div>
    </div>
    <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">Karuna</h1>
    <p className="text-base sm:text-lg text-slate-600">Teman AI yang siap mendengarkan</p>
  </motion.div>
);

export default Header;