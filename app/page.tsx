import { prisma } from '@/lib/prisma';
import CalendarWrapper from '@/components/CalendarWrapper';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { logout } from './actions';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('auth_user')?.value;

  if (!userId) {
    redirect('/login');
  }

  // Fetch logged in user
  const user = await prisma.user.findUnique({
    where: { id: parseInt(userId) },
    include: { category: true },
  });

  if (!user) {
    return (
        <div className="container">
            <h1>Bem-vindo ao HELSA</h1>
            <p>Nenhum usuário encontrado. Por favor, execute o seed do banco de dados.</p>
        </div>
    );
  }

  const shifts = await prisma.shift.findMany({
      include: { user: true }
  });

  return (
    <main className="container">
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
            <h1>HELSA - Gestão de Turnos</h1>
            <p className="text-sm" style={{ color: '#94a3b8' }}>
                Usuário: <span style={{ color: 'white' }}>{user.name}</span> | 
                Categoria: <span style={{ color: 'white' }}>{user.category.name}</span> (R$ {user.category.baseValue}/h)
            </p>
        </div>
        <form action={logout}>
            <button type="submit" className="btn-secondary" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
                Sair
            </button>
        </form>
      </header>
      
      <CalendarWrapper 
          initialShifts={JSON.parse(JSON.stringify(shifts))} 
          user={JSON.parse(JSON.stringify(user))} 
      />
    </main>
  );
}
