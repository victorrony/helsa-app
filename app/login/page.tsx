'use client';

import { login } from '../actions';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn" disabled={pending} style={{ width: '100%', marginTop: '1rem' }}>
      {pending ? 'Entrando...' : 'Entrar'}
    </button>
  );
}

export default function LoginPage() {
  // @ts-ignore - React 19 types might be tricky with Server Actions
  const [state, action] = useActionState(login, null);

  return (
    <div className="container" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '2rem' }}>HELSA</h1>
        <p style={{ marginBottom: '2rem', color: '#94a3b8' }}>Digite seu código de acesso</p>
        
        <form action={action}>
          <input 
            type="password" 
            name="code" 
            placeholder="Código de Acesso" 
            className="input"
            required 
          />
          <SubmitButton />
          {state?.error && <p style={{ color: 'var(--error-color)', marginTop: '1rem' }}>{state.error}</p>}
        </form>
      </div>
    </div>
  );
}
