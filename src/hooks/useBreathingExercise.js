import React, { useState, useEffect } from 'react';
import { toast } from '@/components/ui/use-toast';

export const useBreathingExercise = () => {
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState('inhale');
  const [breathingCount, setBreathingCount] = useState(0);

  useEffect(() => {
    let interval;
    if (breathingActive) {
      interval = setInterval(() => {
        setBreathingCount(prev => {
          const newCount = prev + 1;
          if (newCount % 4 === 0) {
            setBreathingPhase(p => p === 'inhale' ? 'exhale' : 'inhale');
          }
          return newCount;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [breathingActive]);

  const startBreathingExercise = () => {
    setBreathingActive(true);
    setBreathingCount(0);
    setBreathingPhase('inhale');
    toast({
      title: "Latihan Pernapasan Dimulai",
      description: "Ikuti panduan visual dan bernapas dengan tenang"
    });
  };

  const stopBreathingExercise = () => {
    setBreathingActive(false);
    setBreathingCount(0);
  };

  return {
    breathingActive,
    breathingPhase,
    startBreathingExercise,
    stopBreathingExercise
  };
};