import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.5 }}
    className="text-center mt-12 py-6 border-t border-slate-200"
  >
    <p className="text-slate-600 text-sm">
      Karuna adalah asisten AI untuk dukungan psikologis pertama. 
      Untuk bantuan profesional, silakan hubungi tenaga kesehatan mental berlisensi.
    </p>
    <p className="text-slate-500 text-xs mt-2">
      Dibuat dengan ❤️ untuk kesehatan mental remaja Indonesia
    </p>
  </motion.div>
);

export default Footer;