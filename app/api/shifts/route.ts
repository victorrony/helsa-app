import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { calculateShiftValue } from '@/lib/remuneration';
import { addHours, isBefore, parseISO } from 'date-fns';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const start = searchParams.get('start');
    const end = searchParams.get('end');

    const where: any = {};
    if (userId) where.userId = parseInt(userId);
    if (start && end) {
      where.date = {
        gte: parseISO(start),
        lte: parseISO(end),
      };
    }

    const shifts = await prisma.shift.findMany({
      where,
      include: {
        user: true,
      },
      orderBy: {
        date: 'asc',
      },
    });

    return NextResponse.json(shifts);
  } catch (error) {
    console.error('Failed to fetch shifts:', error);
    return NextResponse.json({ error: 'Failed to fetch shifts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, date, duration, type } = body;
    
    // 1. Validate 48h rule
    const shiftDate = new Date(date);
    const now = new Date();
    const minDateAllowed = addHours(now, 48);
    
    if (isBefore(shiftDate, minDateAllowed)) {
       return NextResponse.json(
         { error: 'Shifts must be scheduled at least 48 hours in advance.' },
         { status: 400 }
       );
    }
    
    // 2. Fetch User and Category for calculation
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { category: true },
    });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    // 3. Calculate Value
    const baseValue = user.category.baseValue;
    const value = calculateShiftValue(baseValue, duration, type);
    
    // 4. Create Shift (Prisma will throw on unique constraint for 'date')
    const shift = await prisma.shift.create({
      data: {
        userId,
        date: shiftDate,
        duration,
        type,
        value,
      },
    });
    
    return NextResponse.json(shift);
  } catch (error: any) {
    console.error('Failed to create shift:', error);
    if (error.code === 'P2002') {
       return NextResponse.json({ error: 'This shift slot is already taken.' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Failed to create shift' }, { status: 500 });
  }
}
