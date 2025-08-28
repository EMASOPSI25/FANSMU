import { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

const getSessionId = () => {
  let sessionId = sessionStorage.getItem('karuna-session-id');
  if (!sessionId) {
    sessionId = uuidv4();
    sessionStorage.setItem('karuna-session-id', sessionId);
  }
  return sessionId;
};

export const useChatLogger = () => {
  const [sessionId] = useState(getSessionId());
  const [chatLogs, setChatLogs] = useState(() => {
    try {
      const logs = localStorage.getItem('karuna-chat-logs');
      return logs ? JSON.parse(logs) : [];
    } catch (error) {
      console.error("Failed to parse chat logs from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('karuna-chat-logs', JSON.stringify(chatLogs));
    } catch (error) {
      console.error("Failed to save chat logs to localStorage", error);
    }
  }, [chatLogs]);

  const logInteraction = useCallback((message) => {
    const logEntry = {
      sessionId,
      messageId: message.id,
      timestamp: message.timestamp.toISOString(),
      sender: message.sender,
      text: message.text,
      ...(message.pfaCategory && { pfaCategory: message.pfaCategory }),
    };

    setChatLogs(prevLogs => [...prevLogs, logEntry]);
  }, [sessionId]);

  return { logInteraction, chatLogs };
};