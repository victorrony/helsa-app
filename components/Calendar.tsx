'use client';

import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isBefore, addHours, startOfDay } from 'date-fns';

interface Shift {
  id: number;
  date: string;
  duration: number;
  type: string;
  value: number;
  user?: {
      name: string;
  }
}

interface CalendarProps {
  shifts: Shift[];
  currentUserId: number; // For now assuming simple auth/user selection
  onSelectDate: (date: Date) => void;
  onEditShift: (shift: Shift) => void;
}

const Calendar: React.FC<CalendarProps> = ({ shifts, currentUserId, onSelectDate, onEditShift }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const getShiftForDay = (date: Date) => {
    return shifts.find(s => isSameDay(new Date(s.date), date));
  };

  const handleDayClick = (date: Date) => {
    const shift = getShiftForDay(date);
    if (shift) {
       // If shift exists, maybe edit/view if it belongs to user?
       // Requirement: "modificação... não permitida com menos de 24 horas"
       if (shift.user && shift.user.name /* Check ID logic later */) { 
           onEditShift(shift);
       }
    } else {
       // Create new shift if > 48h
       // Requirement: "Seleção... intervalo mínimo de 48 horas"
       const now = new Date();
       const minDate = addHours(now, 48);
       if (isBefore(date, startOfDay(minDate))) {
           alert('Agendamento deve ser feito com no mínimo 48h de antecedência.'); // Premium UI should use toast
           return;
       }
       onSelectDate(date);
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <button onClick={prevMonth} className="btn-secondary">&lt;</button>
        <h2>{format(currentDate, 'MMMM yyyy')}</h2>
        <button onClick={nextMonth} className="btn-secondary">&gt;</button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem' }}>
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
            <div key={d} style={{ textAlign: 'center', fontWeight: 'bold', padding: '0.5rem' }}>{d}</div>
        ))}
        {daysInMonth.map((day) => {
           const shift = getShiftForDay(day);
           const isMyShift = shift?.user?.name === 'Victor Rony'; // TODO: match ID
           const isOccupied = shift && !isMyShift;
           
           return (
              <div 
                key={day.toString()}
                onClick={() => handleDayClick(day)}
                style={{
                    padding: '1rem',
                    minHeight: '80px',
                    borderRadius: '8px',
                    backgroundColor: isMyShift ? 'rgba(74, 222, 128, 0.2)' : isOccupied ? 'rgba(248, 113, 113, 0.2)' : 'rgba(255,255,255,0.05)',
                    border: isMyShift ? '1px solid var(--success-color)' : isOccupied ? '1px solid var(--error-color)' : '1px solid transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                }}
              >
                  <span>{format(day, 'd')}</span>
                  {shift && (
                    <div style={{ fontSize: '0.75rem' }}>
                        {shift.duration}h
                        {shift.value && <div>R$ {shift.value}</div>}
                    </div>
                  )}
              </div>
           );
        })}
      </div>
    </div>
  );
};

export default Calendar;
