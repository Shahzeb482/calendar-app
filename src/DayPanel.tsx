import React, { useState } from 'react';
import { format, isSameDay } from 'date-fns';
import { ChevronRight, MoreVertical } from 'lucide-react';
import type { EventType } from './types';

interface DayPanelProps {
  selectedDate: Date;
  events: EventType[];
  onEditClick: (event: EventType) => void;
  onDeleteClick: (event: EventType) => void;
}

export const DayPanel: React.FC<DayPanelProps> = ({ selectedDate, events, onEditClick, onDeleteClick }) => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const dayEvents = events.filter(e => isSameDay(e.date, selectedDate))
    // simple sort by time for mock display (real app would parse time string or use date time)
    .sort((a, b) => a.timeString.localeCompare(b.timeString));

  return (
    <aside className="day-panel">
      <header className="panel-header">
        <div className="panel-date">
          <h3>{format(selectedDate, 'MMM d, yyyy')}</h3>
          <p>{format(selectedDate, 'EEEE')}</p>
        </div>
        <button className="next-day-btn">
          <ChevronRight size={24} />
        </button>
      </header>

      <div className="events-list">
        {dayEvents.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No events scheduled for this day.</p>
        ) : (
          dayEvents.map(event => (
            <div key={event.id} className="event-card">
              <div 
                className="event-dot event-indicator" 
                style={{ backgroundColor: event.color, width: '8px', height: '8px' }} 
              />
              <div className="event-details">
                <div className="event-time">{event.timeString}</div>
                <h4>{event.title}</h4>
                <p>Location / Details</p> {/* Static mock placeholder */}
              </div>
              <div className="event-actions" style={{ position: 'relative' }}>
                <button 
                  className="icon-btn" 
                  onClick={() => setOpenDropdownId(openDropdownId === event.id ? null : event.id)}
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
                >
                  <MoreVertical size={16} />
                </button>
                {openDropdownId === event.id && (
                  <div className="dropdown-menu" style={{ 
                    position: 'absolute', 
                    right: 0, 
                    top: '100%', 
                    background: 'var(--bg-card)', 
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    zIndex: 10,
                    minWidth: '100px',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden'
                  }}>
                    <button 
                      onClick={() => { onEditClick(event); setOpenDropdownId(null); }}
                      style={{ padding: '8px 12px', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', borderBottom: '1px solid var(--border-color)', color: 'var(--text-main)' }}
                    >Edit</button>
                    <button 
                      onClick={() => { onDeleteClick(event); setOpenDropdownId(null); }}
                      style={{ padding: '8px 12px', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', color: '#ff4d4f' }}
                    >Delete</button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <button className="remove-btn">
        Remove
      </button>
    </aside>
  );
};
