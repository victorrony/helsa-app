'use client';

import React, { useState } from 'react';
import { SHIFT_TYPES, SHIFT_DURATIONS } from '@/lib/remuneration'; // This needs to be available on client? It's just constants.

interface ShiftModalProps {
  date: Date;
  onSave: (data: { duration: number; type: string }) => void;
  onCancel: () => void;
}

const ShiftModal: React.FC<ShiftModalProps> = ({ date, onSave, onCancel }) => {
  const [duration, setDuration] = useState(4);
  const [type, setType] = useState('DIURNAL');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ duration, type });
  };

  return (
    <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center',
        zIndex: 1000, backdropFilter: 'blur(5px)'
    }}>
        <div className="card" style={{ width: '400px' }}>
            <h3>Agendar Turno: {date.toLocaleDateString()}</h3>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                    <label>Duração (horas)</label>
                    <select 
                        value={duration} 
                        onChange={e => setDuration(Number(e.target.value))}
                        className="input"
                    >
                        {[2, 4, 6, 8].map(d => (
                            <option key={d} value={d}>{d}h</option>
                        ))}
                    </select>
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                    <label>Tipo</label>
                    <select 
                        value={type} 
                        onChange={e => setType(e.target.value)}
                        className="input"
                    >
                        <option value="DIURNAL">Diurno</option>
                        <option value="NOCTURNAL">Noturno (+15%)</option>
                        <option value="HOLIDAY">Feriado (+200%)</option>
                        <option value="HOLIDAY_NOCTURNAL">Feriado Noturno (+220%)</option>
                    </select>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button type="submit" className="btn" style={{ flex: 1 }}>Salvar</button>
                    <button type="button" onClick={onCancel} className="btn btn-secondary" style={{ flex: 1 }}>Cancelar</button>
                </div>
            </form>
        </div>
    </div>
  );
};

export default ShiftModal;
