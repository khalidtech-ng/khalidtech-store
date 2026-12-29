
'use client';

import { useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleAuth(register: boolean) {
    setLoading(true);
    setMessage('');

    const result = register
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    setMessage(
      register
        ? 'Account created! Check your email if confirmation is required.'
        : 'Login successful!'
    );
  }

  return (
    <main style={{ maxWidth: 400, margin: '60px auto', padding: 20 }}>
      <h1>KhalidTech</h1>
      <h2>Customer Account</h2>

      <input
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: 'block', width: '100%', padding: 12, marginBottom: 15 }}
      />

      <input
        type="password"
        placeholder="Password (at least 6 characters)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: 'block', width: '100%', padding: 12, marginBottom: 15 }}
      />

      <button disabled={loading} onClick={() => handleAuth(false)}>
        Login
      </button>

      {' '}

      <button disabled={loading} onClick={() => handleAuth(true)}>
        Create Account
      </button>

      <p>{message}</p>
    </main>
  );
}
