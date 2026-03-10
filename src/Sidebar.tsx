import React from 'react';
import { format, addYears, subYears } from 'date-fns';
import type { EventType } from './types';

interface SidebarProps {
  currentYear: Date;
  setCurrentYear: (date: Date) => void;
  currentMonth: Date;
  setCurrentMonth: (date: Date) => void;
  events: EventType[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentYear,
  setCurrentYear,
  currentMonth,
  setCurrentMonth,
  events,
}) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Helper to count events in a specific month of the current year
  const getEventCountForMonth = (monthIndex: number) => {
    return events.filter(e => {
      return e.date.getFullYear() === currentYear.getFullYear() &&
             e.date.getMonth() === monthIndex;
    }).length;
  };

  return (
    <aside className="sidebar">
      <div 
        className="year-nav hover-effect"
        style={{ cursor: 'pointer' }}
        onClick={() => setCurrentYear(subYears(currentYear, 1))}
      >
        {format(subYears(currentYear, 1), 'yyyy')}
      </div>
      
      <div className="year-nav active">
        {format(currentYear, 'yyyy')}
      </div>

      <div className="months-list">
        {months.map((month, index) => {
          const isActive = currentMonth.getMonth() === index && currentMonth.getFullYear() === currentYear.getFullYear();
          const count = getEventCountForMonth(index);
          
          return (
            <div 
              key={month} 
              className={`month-item ${isActive ? 'active' : ''}`}
              onClick={() => {
                const newDate = new Date(currentYear.getFullYear(), index, 1);
                setCurrentMonth(newDate);
              }}
              style={{ cursor: 'pointer' }}
            >
              <span>{month}</span>
              {count > 0 && (
                <div className="event-count">
                  {/* Render up to 3 dots based on count */}
                  {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
                    <span key={i} className="event-dot" />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div 
        className="year-nav hover-effect"
        style={{ cursor: 'pointer' }}
        onClick={() => setCurrentYear(addYears(currentYear, 1))}
      >
        {format(addYears(currentYear, 1), 'yyyy')}
      </div>
    </aside>
  );
};
