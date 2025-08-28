import React, { useState, useEffect, useRef } from 'react';
import { toast } from '@/components/ui/use-toast';

export const useSpeechRecognition = ({ onResult }) => {
  const [isListening, setIsListening] = useState(false);
  const recognition = useRef(null);

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window)) {
      console.error("Speech recognition not supported");
      return;
    }

    recognition.current = new window.webkitSpeechRecognition();
    const recognitionInstance = recognition.current;
    recognitionInstance.continuous = false;
    recognitionInstance.interimResults = false;
    recognitionInstance.lang = 'id-ID';

    recognitionInstance.onstart = () => {
      setIsListening(true);
    };

    recognitionInstance.onend = () => {
      setIsListening(false);
    };

    recognitionInstance.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
      setIsListening(false);
    };

    recognitionInstance.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
      toast({
        title: "Error",
        description: "Tidak dapat mendengar suara. Coba lagi ya!",
        variant: "destructive"
      });
    };

    return () => {
      recognitionInstance.stop();
    };
  }, [onResult]);

  const startListening = () => {
    if (recognition.current && !isListening) {
      try {
        recognition.current.start();
      } catch (error) {
        console.error("Could not start recognition: ", error);
        setIsListening(false);
      }
    }
  };

  const stopListening = () => {
    if (recognition.current && isListening) {
      recognition.current.stop();
    }
  };

  return { isListening, startListening, stopListening };
};