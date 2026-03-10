export type EventType = {
  id: string;
  title: string;
  description?: string;
  date: Date; // Keep full date object for matching
  timeString: string; // e.g., "10:00 am"
  color: string; // valid CSS color or CSS variable
};
