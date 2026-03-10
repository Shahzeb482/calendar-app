import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { CalendarGrid } from './CalendarGrid';
import { DayPanel } from './DayPanel';
import type { EventType } from './types';
import './App.css';
import { mockEvents } from './mocks/events';
import { AddEventModal } from './AddEventModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';

const today = new Date();

function App() {
  const [events, setEvents] = useState<EventType[]>(mockEvents);
  const [currentYearDate, setCurrentYearDate] = useState<Date>(today);
  const [currentMonthDate, setCurrentMonthDate] = useState<Date>(today);
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventType | null>(null);
  const [deletingEvent, setDeletingEvent] = useState<EventType | null>(null);

  return (
    <div className="app-container">
      <Sidebar 
        currentYear={currentYearDate} 
        setCurrentYear={setCurrentYearDate}
        currentMonth={currentMonthDate}
        setCurrentMonth={setCurrentMonthDate}
        events={events}
      />
      <CalendarGrid 
        currentMonth={currentMonthDate}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        events={events}
        onAddEventClick={() => setIsAddModalOpen(true)}
      />
      <DayPanel 
        selectedDate={selectedDate}
        events={events}
        onEditClick={(event) => setEditingEvent(event)}
        onDeleteClick={(event) => setDeletingEvent(event)}
      />
      
      {(isAddModalOpen || editingEvent) && (
        <AddEventModal 
          onClose={() => {
            setIsAddModalOpen(false);
            setEditingEvent(null);
          }}
          selectedDate={selectedDate}
          initialEvent={editingEvent || undefined}
          onSave={(newEvent) => {
            if (editingEvent) {
              setEvents(events.map(e => e.id === newEvent.id ? newEvent : e));
            } else {
              setEvents([...events, newEvent]);
            }
            setIsAddModalOpen(false);
            setEditingEvent(null);
            setSelectedDate(newEvent.date); // Optional: jump to the date where event was added
          }}
        />
      )}

      {deletingEvent && (
        <DeleteConfirmationModal
          title={`Are you sure you want to delete "${deletingEvent.title}"?`}
          onConfirm={() => {
            setEvents(events.filter(e => e.id !== deletingEvent.id));
            setDeletingEvent(null);
          }}
          onCancel={() => setDeletingEvent(null)}
        />
      )}
    </div>
  );
}

export default App;
