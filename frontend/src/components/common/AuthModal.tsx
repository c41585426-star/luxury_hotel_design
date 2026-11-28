import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ApiError } from '../../services/api';
import { Icon } from './Icon';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: (message: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ open, onClose, onSuccess }) => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setMode('login');
      setPassword('');
      setError(null);
      setSubmitting(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (mode === 'login') {
        const user = await login(email, password);
        onSuccess?.(`Welcome back, ${user.name}`);
      } else {
        const user = await register({ name, email, password, phone });
        onSuccess?.(`Royal Guest account created for ${user.name}`);
      }
      onClose();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.details?.[0]?.message || err.message);
      } else {
        setError('Unable to reach the server. Please verify the backend is running.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center bg-primary/60 backdrop-blur-sm p-0 sm:p-space-md"
      role="dialog"
      aria-modal="true"
      aria-label="Guest Authentication"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-2xl sm:rounded-full shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-space-lg pt-space-lg pb-space-sm flex items-start justify-between border-b border-outline-variant/40">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              Royal Guest Portal
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mt-0.5">
              {mode === 'login' ? 'Sign In to Your Stay' : 'Create Guest Account'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            className="w-9 h-9 rounded-pill bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        <div className="p-space-lg flex flex-col gap-space-md">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-surface-container">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`h-9 rounded-lg font-label-md text-label-md uppercase tracking-wider transition-colors ${
                mode === 'login' ? 'bg-primary text-on-primary' : 'text-on-surface-variant'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`h-9 rounded-lg font-label-md text-label-md uppercase tracking-wider transition-colors ${
                mode === 'register' ? 'bg-primary text-on-primary' : 'text-on-surface-variant'
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="p-space-sm rounded-lg bg-error-container text-on-error-container font-label-md text-label-md">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-space-sm">
            {mode === 'register' && (
              <>
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maharani Devika Sharma"
                    className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </>
            )}

            <div className="flex flex-col gap-1">
              <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="guest@example.com"
                className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                Password *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="h-12 mt-1 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors font-label-md text-label-md uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
            >
              <Icon name={mode === 'login' ? 'login' : 'person_add'} className="text-[18px] text-secondary-fixed" />
              {submitting
                ? 'Please wait...'
                : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
