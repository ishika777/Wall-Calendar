import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useCalendarStore } from '@/store/CalendarContext';
import { holidays as HOLIDAYS } from '@/data/holidays';

interface DatePopoverProps {
  date: Date;
  dateStr: string;
  children: React.ReactNode;
  onAddNote: () => void;
}

export default function DatePopover({ date, dateStr, children, onAddNote }: DatePopoverProps) {
  const { notes } = useCalendarStore() as any;
  const dayNotes = notes.filter((n: any) => n.attachedDate === dateStr);
  
  const monthDay = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const holiday = HOLIDAYS.find((h: any) => h.date === monthDay);

  return (
    <Popover>
      <PopoverTrigger asChild>
        {children}
      </PopoverTrigger>
      <PopoverContent className="w-64 p-4 shadow-xl" align="center" side="top">
        <div className="mb-4">
          <h4 className="font-playfair font-bold text-xl">{date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h4>
          {holiday && <p className="text-sm text-destructive font-medium">{holiday.name}</p>}
        </div>

        {dayNotes.length > 0 ? (
          <div className="space-y-2 mb-4">
            <h5 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Notes</h5>
            {dayNotes.map((note: any) => (
              <div key={note.id} className="p-2 rounded-md bg-muted/50 border flex gap-2">
                <span>{note.emoji}</span>
                <span className="text-sm font-caveat text-lg leading-tight">{note.text}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground italic mb-4">No notes for this day.</p>
        )}

        <Button className="w-full gap-2" variant="outline" onClick={onAddNote}>
          <Plus className="w-4 h-4" /> Add Note
        </Button>
      </PopoverContent>
    </Popover>
  );
}
