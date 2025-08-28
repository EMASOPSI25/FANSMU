import React from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, Heart, Lightbulb, Phone } from 'lucide-react';

const TABS = [
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'mood', label: 'Mood', icon: Heart },
  { id: 'tips', label: 'Tips', icon: Lightbulb },
  { id: 'resources', label: 'Bantuan', icon: Phone }
];

const Navigation = ({ activeTab, setActiveTab }) => (
  <div className="flex justify-center mb-6">
    <div className="glass-card rounded-full p-1 overflow-x-auto hide-scrollbar">
      <div className="flex space-x-1">
        {TABS.map(tab => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? 'default' : 'ghost'}
            className={`rounded-full px-4 sm:px-6 py-2 flex-shrink-0 ${
              activeTab === tab.id 
                ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white' 
                : 'text-slate-600 hover:text-slate-800'
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            <span className="text-sm">{tab.label}</span>
          </Button>
        ))}
      </div>
    </div>
  </div>
);

export default Navigation;