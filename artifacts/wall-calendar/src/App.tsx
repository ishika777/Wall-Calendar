import React from 'react';
import { CalendarProvider } from '@/store/CalendarContext';
import WallCalendar from '@/components/WallCalendar';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

export default function App() {
  return (
    <CalendarProvider>
      <TooltipProvider>
        <div className="min-h-[100dvh] w-full flex items-center justify-center p-4 md:p-8 relative">
          <svg className="hidden">
            <defs>
              <filter id="noiseFilter">
                <feTurbulence 
                  type="fractalNoise" 
                  baseFrequency="0.65" 
                  numOctaves="3" 
                  stitchTiles="stitch"/>
              </filter>
            </defs>
          </svg>
          <div className="noise-overlay" style={{ filter: 'url(#noiseFilter)' }}></div>
          <WallCalendar />
        </div>
        <Toaster />
      </TooltipProvider>
    </CalendarProvider>
  );
}
