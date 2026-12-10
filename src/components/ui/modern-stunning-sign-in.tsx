import { useState, type FormEvent } from 'react';
import { AlertCircle, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { BRAND_ASSETS } from '../../data/fittrackData.ts';
import { validateStaffAuthInput } from '../../utils/validation.ts';

interface ModernStunningSignInProps {
  mode: 'login' | 'setup';
  onAuthenticated: (token: string, email: string) => void;
}

/**
 * Adapted from the FitTrack modern-stunning-sign-in component for Studio Staff Lead & Notification access.
 * Active FitTrack members continue using MoveGuru; this view does not duplicate member portal features.
 */
export function ModernStunningSignIn({
  mode,
  onAuthenticated,
}: ModernStunningSignInProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateStaffAuthInput(email, password);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const endpoint = mode === 'setup' ? '/api/auth/setup' : '/api/auth/login';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const payload = (await response.json()) as {
        token?: string;
        email?: string;
        error?: string;
      };

      if (!response.ok || !payload.token || !payload.email) {
        setError(payload.error || 'Authentication failed. Please check your credentials.');
        return;
      }

      onAuthenticated(payload.token, payload.email);
    } catch {
      setError('Unable to reach FitTrack authentication service. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-[75vh] w-full flex-col items-center justify-center overflow-hidden bg-[#101010] px-4 py-12">
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#333333] bg-[#181818] p-8 shadow-2xl">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 flex items-center justify-center rounded-2xl border border-[#333333] bg-[#101010] p-3">
            <img
              src={BRAND_ASSETS.emblemLogo}
              alt="FitTrack Gym & Personal Training Studio Logo"
              className="h-14 w-auto object-contain mix-blend-lighten"
            />
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white">
            {mode === 'setup' ? 'Claim Staff Portal Access' : 'FitTrack Staff Portal'}
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#BDBDBD]">
            {mode === 'setup'
              ? 'First-time studio setup: create the staff administrator credentials to review incoming free-trial bookings and contact alerts.'
              : 'Sign in with your studio staff credentials to view trial leads and contact notifications.'}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-500/60 bg-red-950/40 p-3.5 text-xs text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="staff-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
            >
              Staff Email
            </label>
            <input
              id="staff-email"
              type="email"
              required
              autoComplete="email"
              placeholder="staff@fittrackgym.in"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#303030] bg-[#0D0D0D] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/50 focus:border-[#FF8500] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="staff-password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
            >
              {mode === 'setup' ? 'Create Password (min 8 characters)' : 'Password / Passcode'}
            </label>
            <div className="relative mt-1.5">
              <input
                id="staff-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete={mode === 'setup' ? 'new-password' : 'current-password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                className="min-h-[44px] w-full rounded-xl border border-[#303030] bg-[#0D0D0D] py-2.5 pl-4 pr-11 text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/50 focus:border-[#FF8500] focus:outline-none"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#BDBDBD] hover:text-[#FF8500] cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-5 py-2.5 text-sm font-bold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{mode === 'setup' ? 'Creating Access...' : 'Signing In...'}</span>
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{mode === 'setup' ? 'Claim Staff Access' : 'Sign In to Lead Portal'}</span>
              </>
            )}
          </button>
        </form>

        <p className="mt-6 border-t border-[#333333] pt-4 text-center text-xs text-[#BDBDBD]">
          Studio members: please use the <strong className="text-white">FitTrack Member App</strong> for workout logs and performance tracking.
        </p>
      </div>
    </div>
  );
}
