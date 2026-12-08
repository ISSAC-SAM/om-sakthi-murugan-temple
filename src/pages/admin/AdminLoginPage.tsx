import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AdminIcon } from '../../components/admin/AdminIcon';
import { TempleIcon } from '../../components/TempleIcon';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { DEMO_ADMIN_CREDENTIALS } from '../../data/adminMockData';

export function AdminLoginPage() {
  const { isAuthenticated, login } = useAdminAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [authError, setAuthError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const validateAndSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEmailError('');
    setPasswordError('');
    setAuthError('');

    const trimmedEmail = email.trim();
    let hasError = false;

    if (!trimmedEmail) {
      setEmailError('Please enter your admin email address.');
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('Please enter a valid email format.');
      hasError = true;
    }

    if (!password) {
      setPasswordError('Please enter your password.');
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      hasError = true;
    }

    if (hasError) return;

    const result = login(trimmedEmail, password);
    if (result.ok) {
      navigate('/admin', { replace: true });
    } else {
      setAuthError(result.error ?? 'Authentication failed.');
    }
  };

  const fillDemoCredentials = () => {
    setEmail(DEMO_ADMIN_CREDENTIALS.email);
    setPassword(DEMO_ADMIN_CREDENTIALS.password);
    setEmailError('');
    setPasswordError('');
    setAuthError('');
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-light-surface-container-low px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
        {/* Top Temple Crest & Heading */}
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-temple-gold bg-light-primary text-temple-gold shadow-md">
            <TempleIcon name="vel" className="h-7 w-7" />
          </div>
          <p className="font-label text-xs font-bold uppercase tracking-widest text-light-secondary">
            Admin Portal • Demo Access
          </p>
          <h1 className="mt-1 font-headline text-3xl font-bold text-light-primary">
            Om Sakthi Murugan Temple
          </h1>
          <p lang="ta" className="mt-0.5 font-tamil text-sm font-semibold text-light-secondary">
            ஓம் சக்தி முருகன் திருக்கோவில்
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-md sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
            <h2 className="font-headline text-2xl font-semibold text-light-primary">
              Administrator Sign In
            </h2>
            <span className="rounded-full border border-temple-gold/50 bg-light-tertiary-container px-2.5 py-0.5 font-label text-xs font-bold text-light-on-tertiary-container">
              Demo Auth
            </span>
          </div>

          {authError && (
            <div
              role="alert"
              className="mb-4 rounded-md border border-red-300 bg-red-50 px-3.5 py-2.5 font-body text-sm text-red-800"
            >
              {authError}
            </div>
          )}

          <form onSubmit={validateAndSubmit} noValidate className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1 block font-label text-[13px] font-bold text-light-on-surface"
              >
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@omsakthitemple.demo"
                aria-invalid={Boolean(emailError)}
                className={`w-full rounded-md border bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-sm text-light-on-surface focus:outline-none focus:ring-2 ${
                  emailError
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-light-outline-variant focus:border-light-primary focus:ring-temple-gold/40'
                }`}
              />
              {emailError && (
                <p className="mt-1 font-body text-xs text-red-700" role="alert">
                  {emailError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1 block font-label text-[13px] font-bold text-light-on-surface"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter demo password"
                  aria-invalid={Boolean(passwordError)}
                  className={`w-full rounded-md border bg-light-surface-container-lowest py-2.5 pl-3.5 pr-11 font-body text-sm text-light-on-surface focus:outline-none focus:ring-2 ${
                    passwordError
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-light-outline-variant focus:border-light-primary focus:ring-temple-gold/40'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
                >
                  <AdminIcon name={showPassword ? 'eyeOff' : 'eye'} className="h-4 w-4" />
                </button>
              </div>
              {passwordError && (
                <p className="mt-1 font-body text-xs text-red-700" role="alert">
                  {passwordError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-1 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-light-primary px-5 py-2.5 font-label text-sm font-bold text-light-on-primary shadow-sm transition-colors hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
            >
              Sign In to Admin Dashboard
            </button>
          </form>

          {/* Clearly Labelled Demo Credentials */}
          <div className="mt-6 rounded-lg border border-temple-gold/50 bg-light-tertiary-container p-4">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="font-label text-xs font-bold uppercase tracking-wide text-light-on-tertiary-container">
                Demo Credentials (Mock Auth Only)
              </span>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="rounded border border-light-secondary/40 bg-light-surface-container-lowest px-2.5 py-1 font-label text-xs font-bold text-light-secondary transition-colors hover:bg-light-secondary hover:text-light-on-secondary"
              >
                Fill Demo Credentials
              </button>
            </div>
            <p className="font-body text-xs text-light-on-tertiary-container">
              Email: <code className="font-semibold">{DEMO_ADMIN_CREDENTIALS.email}</code>
            </p>
            <p className="mt-0.5 font-body text-xs text-light-on-tertiary-container">
              Password: <code className="font-semibold">{DEMO_ADMIN_CREDENTIALS.password}</code>
            </p>
            <p className="mt-2 font-body text-[11px] leading-4 text-light-on-surface-variant">
              Notice: This uses local mock authentication for interface demonstration only and is not
              secure production authentication.
            </p>
          </div>
        </div>

        <div className="mt-5 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-label text-xs font-bold text-light-primary hover:text-light-secondary hover:underline"
          >
            <span>← Return to Public Temple Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
