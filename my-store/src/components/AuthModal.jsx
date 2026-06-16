import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../features/authSlice';
import { X } from 'lucide-react';

export default function AuthModal({ open, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('გთხოვთ, შეიყვანოთ სწორი ელფოსტის მისამართი.');
      return;
    }

    if (trimmedPassword.length < 4) {
      setError('პაროლი უნდა იყოს მინიმუმ 4 სიმბოლო.');
      return;
    }

    dispatch(loginSuccess({
      user: {
        email: trimmedEmail,
        name: trimmedEmail.split('@')[0],
      },
      token: `fake-token-${Date.now()}`,
    }));

    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div className="panel-overlay auth-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="product-modal-close" onClick={onClose} aria-label="დახურვა">
          <X size={20} />
        </button>

        <h2>შესვლა</h2>
        <p className="auth-hint">სატესტო ავტორიზაცია — ნებისმიერი ელფოსტა, პაროლი მინ. 4 სიმბოლო.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="email">ელფოსტა</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tum@example.com"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">პაროლი</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              minLength={4}
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="modal-add-btn">
            შესვლა
          </button>
        </form>
      </div>
    </div>
  );
}
