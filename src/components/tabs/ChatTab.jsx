import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Volume2, VolumeX, Mic, MicOff, Heart, Brain, Play, Pause, RotateCcw, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useBreathingExercise } from '@/hooks/useBreathingExercise';
import { moods } from '@/data/moods';
import CameraModal from '@/components/CameraModal';

const ChatBubble = ({ message, onSpeak }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
  >
    <div className={`chat-bubble ${message.sender}`}>
      <p className="text-sm">{message.text}</p>
      <div className="flex items-center justify-between mt-2">
         {message.sender === 'bot' && message.pfaCategory && (
            <span className="text-xs font-semibold opacity-50 px-2 py-1 rounded-full bg-slate-200 dark:bg-slate-700">
                {message.pfaCategory}
            </span>
        )}
        <span className={`text-xs opacity-70 ${message.sender === 'bot' ? 'ml-auto' : ''}`}>
          {message.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
        </span>
        {message.sender === 'bot' && (
          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 opacity-70 hover:opacity-100"
            onClick={() => onSpeak(message.text)}
          >
            <Volume2 className="w-3 h-3" />
          </Button>
        )}
      </div>
    </div>
  </motion.div>
);

const TypingIndicator = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex justify-start"
  >
    <div className="chat-bubble bot">
      <div className="typing-indicator">
        <div className="typing-dot"></div>
        <div className="typing-dot"></div>
        <div className="typing-dot"></div>
      </div>
    </div>
  </motion.div>
);

const MoodSelector = ({ currentMood, onSelectMood }) => (
  <div className="glass-card rounded-2xl p-6">
    <h3 className="text-lg font-semibold mb-4 flex items-center">
      <Heart className="w-5 h-5 mr-2 text-teal-500" />
      Bagaimana perasaanmu?
    </h3>
    <div className="grid grid-cols-2 gap-3">
      {moods.map(mood => (
        <div
          key={mood.id}
          onClick={() => onSelectMood(mood.id)}
          className={`mood-card ${currentMood === mood.id ? 'selected' : 'bg-white hover:bg-slate-50'}`}
        >
          <mood.icon className={`w-6 h-6 mx-auto mb-2 ${mood.color}`} />
          <p className="text-sm text-center font-medium">{mood.label}</p>
        </div>
      ))}
    </div>
  </div>
);

const BreathingExercise = () => {
  const { breathingActive, breathingPhase, startBreathingExercise, stopBreathingExercise } = useBreathingExercise();

  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <Brain className="w-5 h-5 mr-2 text-teal-500" />
        Latihan Pernapasan
      </h3>
      {breathingActive ? (
        <div className="text-center">
          <div className="breathing-circle mx-auto mb-4 floating-animation">
            <span className="text-lg font-bold">{breathingPhase === 'inhale' ? 'Tarik' : 'Buang'}</span>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            {breathingPhase === 'inhale' ? 'Tarik napas dalam-dalam' : 'Buang napas perlahan'}
          </p>
          <div className="flex justify-center space-x-2">
            <Button onClick={stopBreathingExercise} variant="outline" size="sm">
              <Pause className="w-4 h-4 mr-1" /> Berhenti
            </Button>
            <Button onClick={() => { stopBreathingExercise(); setTimeout(startBreathingExercise, 500); }} variant="outline" size="sm">
              <RotateCcw className="w-4 h-4 mr-1" /> Ulang
            </Button>
          </div>
        </div>
      ) : (
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-r from-teal-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-teal-600" />
          </div>
          <p className="text-sm text-slate-600 mb-4">Latihan pernapasan untuk menenangkan pikiran</p>
          <Button onClick={startBreathingExercise} className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
            <Play className="w-4 h-4 mr-2" /> Mulai Latihan
          </Button>
        </div>
      )}
    </div>
  );
};

const ChatTab = ({ messages, isTyping, onSendMessage, currentMood, onSelectMood, isSpeaking, speak, stopSpeaking, onCapture }) => {
  const [inputText, setInputText] = useState('');
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const messagesEndRef = useRef(null);
  
  const { isListening, startListening, stopListening } = useSpeechRecognition({
    onResult: (transcript) => {
      setInputText(transcript);
    }
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    onSendMessage(inputText);
    setInputText('');
  };

  return (
    <>
      <CameraModal isOpen={isCameraOpen} onClose={() => setIsCameraOpen(false)} onCapture={onCapture} />
      <motion.div
        key="chat"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2">
          <div className="glass-card rounded-2xl p-4 sm:p-6 h-[70vh] lg:h-auto lg:min-h-[500px] flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
              {messages.map(message => (
                <ChatBubble key={message.id} message={message} onSpeak={speak} />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => setIsCameraOpen(true)} variant="ghost" size="icon" className="rounded-full flex-shrink-0">
                <Camera className="w-5 h-5 text-slate-500" />
              </Button>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ketik pesanmu..."
                  className="w-full px-4 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 ${isListening ? 'text-red-500' : 'text-slate-400'}`}
                  onClick={isListening ? stopListening : startListening}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </Button>
              </div>
              <Button onClick={handleSend} disabled={!inputText.trim()} className="rounded-full h-12 w-12 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 flex-shrink-0">
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
          <div className="flex justify-center mt-4 space-x-4">
            {isSpeaking ? (
              <Button onClick={stopSpeaking} variant="outline" className="rounded-full">
                <VolumeX className="w-4 h-4 mr-2" /> Berhenti
              </Button>
            ) : (
              <Button
                onClick={() => {
                  const lastBotMessage = [...messages].reverse().find(m => m.sender === 'bot');
                  if (lastBotMessage) speak(lastBotMessage.text);
                }}
                variant="outline"
                className="rounded-full"
              >
                <Volume2 className="w-4 h-4 mr-2" /> Ulangi
              </Button>
            )}
          </div>
        </div>
        <div className="space-y-6 hidden lg:block">
          <MoodSelector currentMood={currentMood} onSelectMood={onSelectMood} />
          <BreathingExercise />
        </div>
      </motion.div>
    </>
  );
};

export default ChatTab;