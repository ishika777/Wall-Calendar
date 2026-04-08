import React, { useState } from 'react';
import { useCalendarStore } from '@/store/CalendarContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NoteModal from './NoteModal';

export default function NotesPanel() {
  const { notes, theme, deleteNote } = useCalendarStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNext = () => setCurrentIndex(i => (i + 1) % notes.length);
  const handlePrev = () => setCurrentIndex(i => (i - 1 + notes.length) % notes.length);

  const currentNote = notes[currentIndex];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 relative min-h-[250px]">
      <div className="flex items-center justify-between w-full mb-4">
        <h3 className="font-playfair font-bold text-lg text-foreground/80">Notes</h3>
        <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(true)} className="rounded-full w-8 h-8">
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      <div className="relative w-full flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {notes.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <p className="font-caveat text-2xl text-muted-foreground">Add your first note ✨</p>
            </motion.div>
          ) : (
            <motion.div
              key={currentNote.id}
              initial={{ opacity: 0, x: 40, rotate: -2 }}
              animate={{ opacity: 1, x: 0, rotate: currentNote.id.length % 2 === 0 ? 1.5 : -1.5 }}
              exit={{ opacity: 0, x: -40 }}
              whileHover={{ scale: 1.02, y: -4, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative w-full max-w-[240px] p-6 shadow-md rounded-sm"
              style={{
                backgroundColor: theme === 'dark' ? '#2d2b3d' : currentNote.color,
                color: theme === 'dark' ? '#e8e6f0' : '#2c2c3a',
                borderTop: theme === 'dark' ? `4px solid ${currentNote.color}` : 'none'
              }}
            >
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive/10 text-destructive opacity-0 hover:opacity-100 transition-opacity"
                onClick={() => deleteNote(currentNote.id)}
              >
                <Trash2 className="w-3 h-3" />
              </Button>
              <div className="text-3xl mb-2 text-center">{currentNote.emoji}</div>
              <p className="font-caveat text-xl whitespace-pre-wrap leading-tight">
                {currentNote.text}
              </p>
              {currentNote.attachedDate && (
                <p className="text-xs opacity-50 mt-4 text-right font-sans">
                  {currentNote.attachedDate}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {notes.length > 1 && (
        <div className="flex gap-2 mt-4">
          <Button variant="outline" size="icon" onClick={handlePrev} className="w-8 h-8 rounded-full">
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-sm text-muted-foreground flex items-center px-2">
            {currentIndex + 1} / {notes.length}
          </span>
          <Button variant="outline" size="icon" onClick={handleNext} className="w-8 h-8 rounded-full">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      <NoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
