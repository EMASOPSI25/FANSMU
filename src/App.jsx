import React, { useState, useCallback, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from "@/components/ui/use-toast";

import { useChat } from '@/hooks/useChat';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import { useChatLogger } from '@/hooks/useChatLogger';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ChatTab from '@/components/tabs/ChatTab';
import MoodTab from '@/components/tabs/MoodTab';
import TipsTab from '@/components/tabs/TipsTab';
import ResourcesTab from '@/components/tabs/ResourcesTab';
import FallingStars from '@/components/FallingStars';

import { moods as moodDataStatic } from '@/data/moods';

function App() {
  const [currentMood, setCurrentMood] = useState('neutral');
  const [activeTab, setActiveTab] = useState('chat');
  const [theme, setTheme] = useState('light');
  const { toast } = useToast();
  
  const { logInteraction } = useChatLogger();
  const { isSpeaking, speak, stop: stopSpeaking } = useSpeechSynthesis();

  const onApiError = useCallback((error) => {
    toast({
      variant: "destructive",
      title: "Koneksi AI Gagal",
      description: `Terjadi masalah saat menghubungi AI. Silakan coba lagi nanti. (${error.message})`,
    });
  }, [toast]);

  const { messages, isTyping, sendMessage, addMessage } = useChat(speak, logInteraction, onApiError);

  useEffect(() => {
    const moodData = moodDataStatic.find(m => m.id === currentMood);
    const newTheme = moodData ? moodData.theme : 'light';
    setTheme(newTheme);
  }, [currentMood]);

  const handleSelectMood = useCallback((moodId) => {
    setCurrentMood(moodId);
    const mood = moodDataStatic.find(m => m.id === moodId);
    if (mood) {
      sendMessage(`[PILIH_MOOD:${mood.id}]`, moodId);
      setActiveTab('chat');
    }
  }, [sendMessage]);

  const handleSendMessage = (text) => {
    sendMessage(text, currentMood);
  };
  
  const handleRequestTips = useCallback(() => {
    sendMessage('[MINTA_TIPS]', currentMood);
    setActiveTab('chat');
  }, [sendMessage, currentMood]);

  const handleCapture = useCallback(() => {
    const userMessage = addMessage("[Ekspresi wajah dianalisis]", 'user');
    logInteraction(userMessage);
    
    sendMessage("[ANALISIS_KAMERA]", currentMood);

  }, [addMessage, logInteraction, sendMessage, currentMood]);

  return (
    <div className={`min-h-screen relative overflow-hidden ${theme === 'dark' ? 'theme-dark' : 'theme-light'}`}>
      <Helmet>
        <title>Karuna - AI Chatbot Dukungan Psikologis</title>
        <meta name="description" content="Karuna adalah chatbot AI yang memberikan dukungan psikologis pertama untuk remaja dengan kecemasan. Dapatkan bantuan empati dan rujukan profesional." />
      </Helmet>
      
      {theme === 'dark' && <FallingStars />}

      <div className="container mx-auto px-4 py-6 max-w-6xl relative z-10">
        <Header />
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

        <AnimatePresence mode="wait">
          {activeTab === 'chat' && (
            <ChatTab
              messages={messages}
              isTyping={isTyping}
              onSendMessage={handleSendMessage}
              currentMood={currentMood}
              onSelectMood={handleSelectMood}
              isSpeaking={isSpeaking}
              speak={speak}
              stopSpeaking={stopSpeaking}
              onCapture={handleCapture}
            />
          )}
          {activeTab === 'mood' && <MoodTab onSelectMood={handleSelectMood} />}
          {activeTab === 'tips' && <TipsTab onRequestTips={handleRequestTips} />}
          {activeTab === 'resources' && <ResourcesTab />}
        </AnimatePresence>

        <Footer />
      </div>

      <Toaster />
    </div>
  );
}

export default App;