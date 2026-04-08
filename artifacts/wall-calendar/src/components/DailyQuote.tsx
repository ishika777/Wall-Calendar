import React, { useMemo } from 'react';
import { quotes } from '@/data/quotes';
import { useCalendarStore } from '@/store/CalendarContext';

export default function DailyQuote() {
  const { currentMonth } = useCalendarStore();
  
  const todayQuote = useMemo(() => {
    // Use day of the month as an index
    const day = new Date().getDate();
    return quotes[(day - 1 + currentMonth.getMonth() * 31) % quotes.length];
  }, [currentMonth]);

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] text-center z-20">
      <p className="font-lora italic text-white/90 text-lg md:text-xl drop-shadow-md">
        "{todayQuote.text}"
      </p>
      <p className="font-lora text-white/70 text-sm mt-2 drop-shadow-sm">
        — {todayQuote.author}
      </p>
    </div>
  );
}
