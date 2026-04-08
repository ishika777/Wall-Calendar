import React from 'react';
import SpiralBinding from './SpiralBinding';
import HeroImage from './HeroImage';
import NotesPanel from './NotesPanel';
import DateGrid from './DateGrid';
import SettingsDrawer from './SettingsDrawer';
import { useState } from 'react';

export default function WallCalendar() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col relative z-10 transition-shadow duration-500">
      <div className="shadow-[0_20px_60px_rgba(0,0,0,0.12)] dark:shadow-[0_40px_80px_rgba(0,0,0,0.5),0_0_40px_rgba(124,106,247,0.1)] rounded-xl overflow-hidden bg-card border border-border">
        <SpiralBinding />
        
        <HeroImage onOpenSettings={() => setIsSettingsOpen(true)} />
        
        <div className="flex flex-col md:flex-row min-h-[400px]">
          <div className="w-full md:w-[35%] lg:w-[30%] border-r border-border bg-sidebar">
            <NotesPanel />
          </div>
          
          <div className="w-full md:w-[65%] lg:w-[70%] p-4 md:p-6 bg-card relative">
            <DateGrid />
          </div>
        </div>
      </div>

      <SettingsDrawer isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
}
