import React from 'react';
import { useCalendarStore } from '@/store/CalendarContext';
import { SEASONAL_IMAGES } from '@/data/heroImages';
import DailyQuote from './DailyQuote';
import { Button } from '@/components/ui/button';
import { Settings, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroImageProps {
  onOpenSettings: () => void;
}

export default function HeroImage({ onOpenSettings }: HeroImageProps) {
  const { currentMonth, theme, setTheme, selectedHeroImage, accentColor, settings } = useCalendarStore();

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const monthKey = monthNames[currentMonth.getMonth()].substring(0, 3).toLowerCase();
  
  // Use selected image if it's a known key, otherwise it might be an uploaded base64 url
  const imageUrl = SEASONAL_IMAGES[selectedHeroImage] || SEASONAL_IMAGES[monthKey] || selectedHeroImage;

  return (
    <div className="relative w-full h-[240px] md:h-[320px] overflow-hidden bg-muted">
      <motion.img 
        key={imageUrl}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        src={imageUrl} 
        alt="Month Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Top right actions */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
        <Button 
          variant="secondary" 
          size="icon" 
          className="bg-white/20 hover:bg-white/40 text-white border-0 backdrop-blur-md rounded-full"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </Button>
        <Button 
          variant="secondary" 
          size="icon" 
          className="bg-white/20 hover:bg-white/40 text-white border-0 backdrop-blur-md rounded-full"
          onClick={onOpenSettings}
        >
          <Settings className="w-4 h-4" />
        </Button>
      </div>

      {/* Diagonal Accent Shape */}
      <div 
        className="absolute -bottom-1 left-0 right-0 h-16 z-10"
        style={{
          background: accentColor,
          clipPath: 'polygon(0 100%, 100% 100%, 100% 40%, 0% 0%)',
          opacity: theme === 'dark' ? 0.3 : 0.8
        }}
      />

      {/* Title */}
      <div className="absolute bottom-4 right-6 md:bottom-6 md:right-8 text-right z-20">
        <h1 className="font-playfair font-bold text-white text-4xl md:text-5xl lg:text-6xl drop-shadow-lg tracking-tight">
          {monthNames[currentMonth.getMonth()]}
        </h1>
        <p className="font-playfair text-white/80 text-xl md:text-2xl mt-1 drop-shadow-md">
          {currentMonth.getFullYear()}
        </p>
      </div>

      {settings.showDailyQuote && <DailyQuote />}
    </div>
  );
}
