import { useState } from 'react';
import type { EventType } from '../types';

export const COLOR_SWATCHES = [
  'var(--dot-blue)', 
  'var(--dot-green)', 
  'var(--dot-red)', 
  'var(--dot-purple)', 
  'var(--dot-yellow)'
];

interface UseEventFormProps {
  initialEvent?: EventType;
  selectedDate?: Date;
  onSave: (event: EventType) => void;
}

export const useEventForm = ({ initialEvent, selectedDate, onSave }: UseEventFormProps) => {
  const [title, setTitle] = useState(initialEvent?.title || '');
  const [titleError, setTitleError] = useState('');
  const [description, setDescription] = useState(initialEvent?.description || '');
  const [isAllDay, setIsAllDay] = useState(initialEvent?.timeString === 'All Day');
  const [selectedColor, setSelectedColor] = useState(initialEvent ? initialEvent.color : COLOR_SWATCHES[0]);

  const [date, setDate] = useState(() => {
    const d = initialEvent ? initialEvent.date : (selectedDate || new Date());
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  });
  
  const [time, setTime] = useState(() => {
    if (initialEvent && initialEvent.timeString !== 'All Day') {
      const parts = initialEvent.timeString.split(' ');
      if (parts.length === 2) {
        const [timePart, ampm] = parts;
        let [h, m] = timePart.split(':').map(Number);
        if (ampm.toLowerCase() === 'pm' && h < 12) h += 12;
        if (ampm.toLowerCase() === 'am' && h === 12) h = 0;
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      }
    }
    const d = new Date();
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(Math.floor(d.getMinutes() / 15) * 15).padStart(2, '0'); // Round to 15 min
    return `${hours}:${minutes}`;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setTitleError('Event title is required.');
      return;
    }

    const [year, month, day] = date.split('-').map(Number);
    const eventDate = new Date(year, month - 1, day);

    let finalTimeString = 'All Day';
    if (!isAllDay) {
      let [hours, minutes] = time.split(':').map(Number);
      const ampm = hours >= 12 ? 'pm' : 'am';
      hours = hours % 12;
      hours = hours ? hours : 12;
      finalTimeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${ampm}`;
    }

    const newEvent: EventType = {
      id: initialEvent ? initialEvent.id : Math.random().toString(36).substring(2, 9),
      title: title.trim(),
      description: description.trim(),
      date: eventDate,
      timeString: finalTimeString,
      color: selectedColor
    };

    onSave(newEvent);
  };

  return {
    title, setTitle, titleError, setTitleError,
    description, setDescription,
    isAllDay, setIsAllDay,
    selectedColor, setSelectedColor,
    date, setDate,
    time, setTime,
    handleSubmit
  };
};
