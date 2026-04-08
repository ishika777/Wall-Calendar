import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useCalendarStore, DateRangeType } from '@/store/CalendarContext';

interface RangeTypeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (type: DateRangeType, label: string) => void;
  startDate: string;
  endDate: string;
}

const RANGE_TYPES: { type: DateRangeType; icon: string; label: string; desc: string; colors: string }[] = [
  { type: 'vacation', icon: '🏖️', label: 'Vacation', desc: 'Time off, travel, holidays', colors: 'from-[#FF6B6B] to-[#FFA07A]' },
  { type: 'focus', icon: '🎯', label: 'Focus Sprint', desc: 'Deep work, major projects', colors: 'from-[#3B82F6] to-[#6366F1]' },
  { type: 'study', icon: '📚', label: 'Study Block', desc: 'Learning, exams, courses', colors: 'from-[#8B5CF6] to-[#A78BFA]' },
  { type: 'work', icon: '💼', label: 'Work Mode', desc: 'Business trips, conferences', colors: 'from-[#64748B] to-[#94A3B8]' },
  { type: 'rest', icon: '🌿', label: 'Rest & Recovery', desc: 'Mental health, sick days', colors: 'from-[#10B981] to-[#34D399]' },
];

export default function RangeTypeModal({ isOpen, onClose, onSelect, startDate, endDate }: RangeTypeModalProps) {
  const [customLabel, setCustomLabel] = useState('');

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-playfair text-xl">Save Date Range</DialogTitle>
          <p className="text-sm text-muted-foreground">
            {startDate} to {endDate}
          </p>
        </DialogHeader>

        <div className="grid gap-3 py-4">
          {RANGE_TYPES.map((rt) => (
            <button
              key={rt.type}
              className="flex items-center gap-4 p-3 rounded-lg border transition-all hover:bg-muted/50 text-left w-full group relative overflow-hidden"
              onClick={() => onSelect(rt.type, customLabel || rt.label)}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${rt.colors} opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className="text-3xl">{rt.icon}</div>
              <div className="flex-1 relative z-10">
                <h4 className="font-semibold text-foreground">{rt.label}</h4>
                <p className="text-sm text-muted-foreground">{rt.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
