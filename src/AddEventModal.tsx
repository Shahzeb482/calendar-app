import React from 'react';
import type { EventType } from './types';
import { useEventForm, COLOR_SWATCHES } from './hooks/useEventForm';
import { useEscapeKey } from './hooks/useEscapeKey';
import { Modal } from './components/Modal';
import { Input } from './components/Input';
import { Checkbox } from './components/Checkbox';
import { Textarea } from './components/Textarea';
import { Button } from './components/Button';
import { ColorPicker } from './components/ColorPicker';
import './AddEventModal.css';

interface AddEventModalProps {
  onClose: () => void;
  onSave: (event: EventType) => void;
  selectedDate?: Date;
  initialEvent?: EventType;
}

export const AddEventModal: React.FC<AddEventModalProps> = ({ onClose, onSave, selectedDate, initialEvent }) => {
  const {
    title, setTitle, titleError, setTitleError,
    description, setDescription,
    isAllDay, setIsAllDay,
    selectedColor, setSelectedColor,
    date, setDate,
    time, setTime,
    handleSubmit
  } = useEventForm({ initialEvent, selectedDate, onSave });

  useEscapeKey(onClose);

  return (
    <Modal 
      onClose={onClose} 
      title={initialEvent ? 'Edit Event' : 'Create New Event'}
    >
      <form onSubmit={handleSubmit} className="modal-body">
        <Input 
          id="title"
          label={<>Event Title <span className="required">*</span></>}
          error={titleError}
          maxLength={50}
          value={title}
          onChange={e => { setTitle(e.target.value); if (titleError) setTitleError(''); }}
          placeholder="e.g., Weekly Team Sync"
          autoFocus
        />
        
        <Checkbox 
          label="All Day"
          checked={isAllDay}
          onChange={e => setIsAllDay(e.target.checked)}
        />

        <div className="form-row">
          <Input 
            id="date"
            wrapperClassName="half"
            label="Date"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            required
          />
          
          {!isAllDay && (
            <Input 
              id="time"
              wrapperClassName="half"
              label="Time"
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
              required
            />
          )}
        </div>

        <Textarea 
          id="description"
          label={
            <>
              <span>Description (Optional)</span>
              <span className="char-count">{description.length}/500</span>
            </>
          }
          maxLength={500}
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Add additional details, location, or notes..."
          rows={3}
        />

        <ColorPicker 
          colors={COLOR_SWATCHES}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
        />
        
        <div className="modal-footer">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">Save Event</Button>
        </div>
      </form>
    </Modal>
  );
};
