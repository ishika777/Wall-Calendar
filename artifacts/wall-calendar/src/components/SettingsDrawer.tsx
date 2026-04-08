import React from 'react';
import { useCalendarStore } from '@/store/CalendarContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { SEASONAL_IMAGES } from '@/data/heroImages';
import { Input } from '@/components/ui/input';

const ACCENT_COLORS = [
  '#4a90d9', // sky blue
  '#7c6af7', // electric violet
  '#10B981', // emerald
  '#F59E0B', // amber
  '#EF4444', // red
  '#EC4899', // rose
  '#8B5CF6', // violet
  '#14B8A6', // teal
];

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsDrawer({ isOpen, onClose }: SettingsDrawerProps) {
  const { 
    settings, setSettings, 
    accentColor, setAccentColor,
    selectedHeroImage, setSelectedHeroImage
  } = useCalendarStore();

  const handleToggle = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedHeroImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="font-playfair text-2xl">Calendar Settings</SheetTitle>
        </SheetHeader>

        <div className="grid gap-8">
          <div className="space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-muted-foreground">Accent Color</h4>
            <div className="flex flex-wrap gap-2">
              {ACCENT_COLORS.map(color => (
                <button
                  key={color}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${color === accentColor ? 'border-foreground scale-110' : 'border-transparent hover:scale-110'}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setAccentColor(color)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-muted-foreground">Display Options</h4>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="show-holidays" className="cursor-pointer">Show Public Holidays</Label>
              <Switch 
                id="show-holidays" 
                checked={settings.showHolidays} 
                onCheckedChange={() => handleToggle('showHolidays')} 
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="show-week-numbers" className="cursor-pointer">Show Week Numbers</Label>
              <Switch 
                id="show-week-numbers" 
                checked={settings.showWeekNumbers} 
                onCheckedChange={() => handleToggle('showWeekNumbers')} 
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="show-quotes" className="cursor-pointer">Show Daily Quotes</Label>
              <Switch 
                id="show-quotes" 
                checked={settings.showDailyQuote} 
                onCheckedChange={() => handleToggle('showDailyQuote')} 
              />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-muted-foreground">Hero Image</h4>
            
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(SEASONAL_IMAGES).map(([month, url]) => (
                <div 
                  key={month}
                  className={`relative aspect-video rounded-md overflow-hidden cursor-pointer border-2 transition-all ${selectedHeroImage === month ? 'border-primary' : 'border-transparent hover:opacity-80'}`}
                  onClick={() => setSelectedHeroImage(month)}
                >
                  <img src={url} alt={month} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="text-white text-xs font-bold uppercase">{month}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Label htmlFor="image-upload" className="cursor-pointer block text-center p-2 border-2 border-dashed rounded-md hover:bg-muted transition-colors">
                Upload Custom Image
                <Input id="image-upload" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </Label>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
