import React, { useState, useCallback } from 'react';
import { PFA, generateBotResponse } from '@/lib/pfa-response-generator';

export const useChat = (speak, logInteraction, onApiError) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Halo! Saya Karuna, asisten AI yang siap mendengarkan dan membantu kamu. Bagaimana perasaanmu hari ini?",
      sender: 'bot',
      timestamp: new Date(),
      pfaCategory: PFA.LOOK,
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = useCallback((messageData, sender) => {
    const newMessage = typeof messageData === 'string'
      ? {
          id: Date.now(),
          text: messageData,
          sender,
          timestamp: new Date()
        }
      : { ...messageData, sender };
    
    setMessages(prev => [...prev, newMessage]);
    return newMessage;
  }, []);

  const sendMessage = useCallback(async (text, currentMood) => {
    if (!text.trim()) return;

    // Don't show internal commands to the user, but log them
    if (!text.startsWith('[')) {
        const userMessage = addMessage(text, 'user');
        logInteraction(userMessage);
    } else {
        logInteraction({
            id: Date.now(),
            text: text,
            sender: 'internal_command',
            timestamp: new Date()
        });
    }
    
    setIsTyping(true);

    try {
        const { text: botResponseText, pfaCategory } = await generateBotResponse(text, currentMood, messages);
        
        const botMessage = {
            id: Date.now(),
            text: botResponseText,
            sender: 'bot',
            timestamp: new Date(),
            pfaCategory
        };

        addMessage(botMessage, 'bot');
        logInteraction(botMessage);

        speak(botResponseText);
    } catch (error) {
        console.error("Error getting bot response:", error);
        if(onApiError) {
          onApiError(error);
        }
        const errorMessage = {
            id: Date.now(),
            text: "Maaf, sepertinya saya sedang mengalami sedikit gangguan. Bisakah kita coba lagi beberapa saat nanti?",
            sender: 'bot',
            timestamp: new Date(),
            pfaCategory: PFA.LINK
        };
        addMessage(errorMessage, 'bot');
        logInteraction(errorMessage);
    } finally {
        setIsTyping(false);
    }
  }, [addMessage, speak, logInteraction, messages, onApiError]);

  return { messages, isTyping, sendMessage, addMessage };
};