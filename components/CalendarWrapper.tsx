'use client';

import React, { useState } from 'react';
import Calendar from './Calendar';
import ShiftModal from './ShiftModal';
import { useRouter } from 'next/navigation';

export default function CalendarWrapper({ initialShifts, user }: { initialShifts: any[], user: any }) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
  };

  const handleEditShift = (shift: any) => {
      // Implement edit logic later if needed
      // For now just alert
      alert(`Turno em ${new Date(shift.date).toLocaleDateString()}, Valor: R$ ${shift.value}`);
      // Ideally open modal with data to PUT
  };

  const handleSaveShift = async (data: { duration: number; type: string }) => {
     if (!selectedDate) return;

     try {
         const res = await fetch('/api/shifts', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify({
                 userId: user.id,
                 date: selectedDate.toISOString(),
                 duration: data.duration,
                 type: data.type
             })
         });
         
         if (!res.ok) {
             const json = await res.json();
             alert(json.error || 'Erro ao salvar turno');
             return;
         }
         
         setIsModalOpen(false);
         router.refresh(); // Refresh server data
         
     } catch (err) {
         console.error(err);
         alert('Erro inesperado');
     }
  };

  return (
    <>
      <Calendar 
        shifts={initialShifts} 
        currentUserId={user.id} 
        onSelectDate={handleSelectDate}
        onEditShift={handleEditShift}
      />
      
      {isModalOpen && selectedDate && (
        <ShiftModal 
            date={selectedDate} 
            onSave={handleSaveShift} 
            onCancel={() => setIsModalOpen(false)} 
        />
      )}

      <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 16, height: 16, borderRadius: 4, background: 'rgba(74, 222, 128, 0.2)', border: '1px solid var(--success-color)' }}></div>
              <span>Seus Turnos</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 16, height: 16, borderRadius: 4, background: 'rgba(248, 113, 113, 0.2)', border: '1px solid var(--error-color)' }}></div>
              <span>Ocupado</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 16, height: 16, borderRadius: 4, background: 'rgba(255, 255, 255, 0.05)', border: '1px solid transparent' }}></div>
              <span>Disponível</span>
          </div>
      </div>
    </>
  );
}
