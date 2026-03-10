import type { EventType } from '../types';

const today = new Date();
const currentYear = today.getFullYear();
const currentMonth = today.getMonth();

export const mockEvents: EventType[] = [
  { id: '1', title: 'Computer conference', date: new Date(currentYear, currentMonth, 3), timeString: '05:00 pm', color: 'var(--dot-blue)' },
  { id: '2', title: 'A very important dinner with Anna', date: new Date(currentYear, currentMonth, 9), timeString: '03:45 pm', color: 'var(--dot-red)' },
  { id: '3', title: 'Product Design Congress', date: new Date(currentYear, currentMonth, 12), timeString: '10:00 am', color: 'var(--dot-purple)' },
  { id: '4', title: 'Design Competition Submission', date: new Date(currentYear, currentMonth, 17), timeString: '9:30 am', color: 'var(--dot-yellow)' },
  { id: '5', title: 'Go fishing with family', date: new Date(currentYear, currentMonth, 22), timeString: '11:30 am', color: 'var(--dot-purple)' },
  { id: '6', title: 'Playing basketball with George', date: new Date(currentYear, currentMonth, 26), timeString: '01:30 pm', color: 'var(--dot-blue)' },
  
  // Previous month mock
  { id: '7', title: 'Monthly Review', date: new Date(currentYear, currentMonth - 1, 15), timeString: '10:00 am', color: 'var(--dot-green)' },
  // Next month mock
  { id: '8', title: 'Start of Q3 Planning', date: new Date(currentYear, currentMonth + 1, 5), timeString: '09:00 am', color: 'var(--dot-red)' },

  // Added events for the current year
  { id: '9', title: 'New Year Party', date: new Date(currentYear, 0, 1), timeString: '08:00 pm', color: 'var(--dot-purple)' },
  { id: '10', title: 'Winter Ski Trip', date: new Date(currentYear, 0, 15), timeString: '08:00 am', color: 'var(--dot-blue)' },
  { id: '11', title: 'Valentine Day Dinner', date: new Date(currentYear, 1, 14), timeString: '07:30 pm', color: 'var(--dot-red)' },
  { id: '12', title: 'Dentist Appointment', date: new Date(currentYear, 2, 5), timeString: '02:00 pm', color: 'var(--dot-green)' },
  { id: '13', title: 'Spring Festival', date: new Date(currentYear, 3, 10), timeString: '12:00 pm', color: 'var(--dot-yellow)' },
  { id: '14', title: 'Tech Meetup', date: new Date(currentYear, 4, 18), timeString: '06:00 pm', color: 'var(--dot-blue)' },
  { id: '15', title: 'Summer Vacation Start', date: new Date(currentYear, 5, 20), timeString: '09:00 am', color: 'var(--dot-yellow)' },
  { id: '16', title: 'Independence Day Fireworks', date: new Date(currentYear, 6, 4), timeString: '09:00 pm', color: 'var(--dot-red)' },
  { id: '17', title: 'Project Deadline', date: new Date(currentYear, 7, 30), timeString: '05:00 pm', color: 'var(--dot-red)' },
  { id: '18', title: 'Autumn Retreat', date: new Date(currentYear, 8, 15), timeString: '08:00 am', color: 'var(--dot-green)' },
  { id: '19', title: 'Halloween Party', date: new Date(currentYear, 9, 31), timeString: '08:00 pm', color: 'var(--dot-purple)' },
  { id: '20', title: 'Thanksgiving Dinner', date: new Date(currentYear, 10, 26), timeString: '06:00 pm', color: 'var(--dot-yellow)' },
  { id: '21', title: 'Christmas Eve Celebration', date: new Date(currentYear, 11, 24), timeString: '07:00 pm', color: 'var(--dot-green)' }
];
