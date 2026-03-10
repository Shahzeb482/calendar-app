import React from 'react';
import { 
  format, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  startOfMonth, 
  endOfMonth, 
  isSameMonth, 
  isSameDay, 
  isToday 
} from 'date-fns';
import { Plus } from 'lucide-react';
import type { EventType } from './types';

interface CalendarGridProps {
  currentMonth: Date;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  events: EventType[];
  onAddEventClick: () => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  currentMonth,
  selectedDate,
  setSelectedDate,
  events,
  onAddEventClick,
}) => {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 0 }); // Sunday start
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const dateFormat = "d";
  const daysInGrid = eachDayOfInterval({
    start: startDate,
    end: endDate
  });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <main className="calendar-main">
      <header className="calendar-header">
        <h2>{format(currentMonth, 'MMMM')}</h2>
        <div className="header-actions">
          <img 
            src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" 
            alt="Profile" 
            className="profile-pic" 
          />
          <button className="add-btn" onClick={onAddEventClick}>
            <Plus size={20} />
          </button>
        </div>
      </header>

      <div className="days-of-week">
        {weekDays.map(day => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="calendar-grid">
        {daysInGrid.map(day => {
          const dayEvents = events.filter(e => isSameDay(e.date, day));
          
          return (
            <div
              key={day.toString()}
              className={`day-cell ${!isSameMonth(day, monthStart) ? 'other-month' : ''} ${isSameDay(day, selectedDate) ? 'selected' : ''} ${isToday(day) ? 'today' : ''}`}
              onClick={() => setSelectedDate(day)}
            >
              <span>{format(day, dateFormat)}</span>
              
              {dayEvents.length > 0 && (
                <div className="day-events">
                  {dayEvents.slice(0, 3).map((e, index) => (
                    <span 
                      key={index} 
                      className="event-dot" 
                      style={{ backgroundColor: e.color || 'var(--dot-purple)' }} 
                    />
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </main>
  );
};
