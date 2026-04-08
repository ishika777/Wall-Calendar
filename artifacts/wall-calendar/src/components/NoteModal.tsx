import React, { useState } from 'react';
import { useCalendarStore, Note } from '@/store/CalendarContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import EmojiPicker from 'emoji-picker-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Smile } from 'lucide-react';

const PASTEL_COLORS = [
  '#FFF9C4', // yellow
  '#FFD6E0', // pink
  '#C7F5E3', // mint
  '#E8D5F5', // lavender
  '#FFE0B2', // orange
  '#B3E5FC', // blue
];

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  attachedDate?: string; // YYYY-MM-DD
}

export default function NoteModal({ isOpen, onClose, attachedDate }: NoteModalProps) {
  const { addNote } = useCalendarStore();
  const [text, setText] = useState('');
  const [emoji, setEmoji] = useState('📌');
  const [color, setColor] = useState(PASTEL_COLORS[0]);

  const handleSave = () => {
    if (!text.trim()) return;

    const newNote: Note = {
      id: crypto.randomUUID(),
      text: text.trim(),
      emoji,
      color,
      attachedDate,
      createdAt: new Date().toISOString()
    };

    addNote(newNote);
    setText('');
    setEmoji('📌');
    setColor(PASTEL_COLORS[0]);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a Note {attachedDate ? `for ${attachedDate}` : ''}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="flex gap-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-12 h-12 p-0 text-2xl">
                  {emoji}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <EmojiPicker onEmojiClick={(e) => setEmoji(e.emoji)} />
              </PopoverContent>
            </Popover>

            <div className="flex flex-wrap gap-2 flex-1 items-center bg-muted/50 p-2 rounded-md">
              {PASTEL_COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${c === color ? 'border-primary scale-110' : 'border-transparent hover:scale-110'}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="note-text">Message</Label>
            <Textarea
              id="note-text"
              className="font-caveat text-xl h-32 resize-none"
              placeholder="What's on your mind?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{ backgroundColor: color, color: '#2c2c3a' }}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>Save Note</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
