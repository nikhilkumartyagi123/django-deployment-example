import { useState } from 'react';
import { login, register } from '../api/auth';

function AuthForm({ onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const isRegister = mode === 'register';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      if (isRegister) {
        await register(email, password);
      }
      onAuthenticated(await login(email, password));
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  const toggleMode = () => {
    setMode(isRegister ? 'login' : 'register');
    setError('');
  };

  return (
    <div className="auth-container">
      <form className="modal small" onSubmit={handleSubmit}>
        <h2>{isRegister ? 'Create Account' : 'Sign In'}</h2>
        {error && <p className="error">{error}</p>}
        <div className="form-grid single">
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={isRegister ? 'new-password' : 'current-password'}
            />
          </label>
        </div>
        {isRegister && (
          <p className="hint">At least 6 characters with uppercase and lowercase letters, a digit, and a symbol.</p>
        )}
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={toggleMode} disabled={submitting}>
            {isRegister ? 'Have an account? Sign in' : 'Create account'}
          </button>
          <button type="submit" disabled={submitting}>
            {submitting ? 'Please wait...' : isRegister ? 'Register' : 'Sign In'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AuthForm;
