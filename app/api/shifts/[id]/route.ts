import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { calculateShiftValue } from '@/lib/remuneration';
import { differenceInHours, isBefore, addHours } from 'date-fns';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    await prisma.shift.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete shift:', error);
    return NextResponse.json({ error: 'Failed to delete shift' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    const body = await request.json();
    const { duration, type, date } = body; // Assume date can also change, or just details?

    // 1. Fetch existing shift
    const existingShift = await prisma.shift.findUnique({
      where: { id },
      include: { user: { include: { category: true } } }
    });
    
    if (!existingShift) {
      return NextResponse.json({ error: 'Shift not found' }, { status: 404 });
    }

    // 2. Validate 24h rule
    // "Modification not allowed < 24h before start"
    const shiftStart = existingShift.date;
    const now = new Date();
    
    const hoursUntilStart = differenceInHours(shiftStart, now);
    
    if (hoursUntilStart < 24) {
      return NextResponse.json(
        { error: 'Cannot modify shift less than 24 hours before start.' },
        { status: 400 }
      );
    }

    // 3. If date is changing, apply 48h rule for the NEW date?
    // Rule: "A seleção de turnos deve ser feita com um intervalo mínimo de 48 horas"
    // Assuming changing date is like selecting a new one.
    if (date) {
        const newDate = new Date(date);
        const minDateAllowed = addHours(now, 48);
        if (isBefore(newDate, minDateAllowed)) {
            return NextResponse.json(
                { error: 'Rescheduled date must be at least 48 hours in future.' },
                { status: 400 }
            );
        }
    }

    // 4. Recalculate Value
    const baseValue = existingShift.user.category.baseValue;
    const newDuration = duration || existingShift.duration;
    const newType = type || existingShift.type;
    
    const newValue = calculateShiftValue(baseValue, newDuration, newType);

    // 5. Update
    const updatedShift = await prisma.shift.update({
      where: { id },
      data: {
        duration: newDuration,
        type: newType,
        value: newValue,
        date: date ? new Date(date) : undefined,
      },
    });

    return NextResponse.json(updatedShift);
  } catch (error) {
    console.error('Failed to update shift:', error);
    return NextResponse.json({ error: 'Failed to update shift' }, { status: 500 });
  }
}
