import React, { useState } from 'react';
import { useAuth } from '../lib/auth';

export const DeleteAccountPage: React.FC = () => {
  const { user, login, deleteAccount } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage('');
    if (!confirmed) {
      setMessage('Confirm that you understand this action permanently deletes your account and data.');
      return;
    }

    setBusy(true);
    try {
      let accountToken: string | undefined;
      if (!user) {
        const signedIn = await login(email.trim(), password);
        if (!signedIn.ok) {
          setMessage(signedIn.message || 'Could not verify your account.');
          return;
        }
        accountToken = signedIn.token;
      }

      const result = await deleteAccount(password, accountToken);
      if (!result.ok) {
        setMessage(result.message || 'Account deletion failed. Please try again.');
        return;
      }
      setMessage('Your account and associated data have been deleted.');
      setPassword('');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="container" style={{ maxWidth: 640, paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-8)' }}>
      <section className="card" style={{ padding: 'var(--space-6)' }}>
        <h1>Delete your MPUZA account</h1>
        <p>This permanently deletes your account, profile, saved applications, messages, and uploaded CVs. This action cannot be undone.</p>
        <form onSubmit={submit} style={{ display: 'grid', gap: 'var(--space-3)' }}>
          {!user && (
            <div>
              <label htmlFor="delete-email">Account email</label>
              <input id="delete-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
          )}
          <div>
            <label htmlFor="delete-password">Password</label>
            <input id="delete-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          </div>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)' }}>
            <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />
            I understand this permanently deletes my account and associated data.
          </label>
          {message && <p role="status">{message}</p>}
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'Deleting…' : 'Permanently delete account'}
          </button>
        </form>
        <p style={{ marginTop: 'var(--space-4)' }}><a href="/">Return to MPUZA</a></p>
      </section>
    </main>
  );
};
