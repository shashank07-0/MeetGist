import { useState } from 'react';
import { Eye, EyeOff, Loader2, Check } from 'lucide-react';
import api from '../api';

export default function AuthPage({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [tilt, setTilt] = useState({ x: 4, y: 6 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x: y, y: x });
  };

  const handleMouseLeave = () => setTilt({ x: 4, y: 6 });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const payload = isLogin ? { email, password } : { name, email, password };
      const { data } = await api.post(endpoint, payload);
      localStorage.setItem('meetgist_token', data.token);
      localStorage.setItem('meetgist_user', JSON.stringify(data.user));
      onAuth(data.user);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-canvas text-on-canvas">
      {/* Left Panel: Brand Identity & Preview Card */}
      <aside
  onMouseMove={handleMouseMove}
  onMouseLeave={handleMouseLeave}
  className="lg:col-span-6 bg-accent text-on-accent p-8 lg:p-14 flex flex-col justify-between relative overflow-hidden"
>
        <div className="flex items-center justify-between relative z-10">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-8 rounded bg-surface text-accent inline-flex items-center justify-center shrink-0">
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12V4l5 4 5-4v8" />
              </svg>
            </span>
            <span className="text-[18px] font-semibold tracking-tight text-on-accent">MeetGist</span>
          </div>
        </div>

        <div className="my-12 lg:my-0 flex flex-col gap-8 relative z-10">
          <div className="flex flex-col gap-2.5 max-w-md animate-fade-up delay-100">
            <h2 className="text-[32px] lg:text-[38px] leading-[1.15] font-semibold tracking-[-0.025em] text-on-accent">
              Turn conversations into clarity.
            </h2>
            <p className="text-[14px] leading-relaxed text-accent-subtle">
              Real-time speech transcription, automatic slide capture, and structured summaries ready the moment your call ends.
            </p>
          </div>

          <div className="auth-3d-stage relative max-w-lg py-4">
            <div
  style={{
    transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
    transition: 'transform 0.2s ease-out',
  }}
  className="auth-float-card animate-fade-up delay-200 bg-surface text-on-surface border border-border rounded-[10px] p-5 flex flex-col gap-4"
>
  <div className="flex items-center justify-between border-b border-border pb-3">
    <div className="flex items-center gap-2">
      <span className="relative w-2 h-2 rounded-full bg-accent live-dot" />
      <span className="text-[12px] font-medium text-on-surface">Product Sync · Live Intelligence</span>
    </div>
                <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                  <span className="w-0.5 h-2 bg-accent rounded-full wave-bar" style={{ animationDelay: '0ms' }} />
                  <span className="w-0.5 h-3.5 bg-accent rounded-full wave-bar" style={{ animationDelay: '160ms' }} />
                  <span className="w-0.5 h-1.5 bg-accent rounded-full wave-bar" style={{ animationDelay: '300ms' }} />
                  <span className="w-0.5 h-3 bg-accent rounded-full wave-bar" style={{ animationDelay: '100ms' }} />
                </div>
              </div>

              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-5 aspect-video rounded border border-border bg-canvas flex items-center justify-center p-2">
                  <div className="w-full h-full border border-dashed border-border-strong rounded flex items-center justify-center text-[10px] text-muted font-medium">
                    Slide Preview
                  </div>
                </div>
                <div className="col-span-7 flex flex-col gap-1">
                  <span className="text-[11px] font-medium text-accent">Key Decision Captured</span>
                  <p className="text-[12px] font-medium text-on-surface leading-snug">
                    Edge proxy read-replica routing approved for Q1 rollout.
                  </p>
                  <span className="text-[11px] text-muted">Captured at 14:22</span>
                </div>
              </div>
            </div>

            <div className="auth-float-badge absolute -bottom-2 right-4 bg-surface border border-border rounded-[8px] px-3.5 py-2 flex items-center gap-2.5">
              <span className="w-6 h-6 rounded bg-accent-subtle text-accent inline-flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-semibold text-on-surface">3 Action Items Ready</p>
                <p className="text-[10px] text-muted">Saved to workspace</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[12px] text-accent-subtle border-t border-white/15 pt-5 relative z-10">
          <span>MeetGist · Meeting Notes Workspace</span>
          <span>No bots join your call</span>
        </div>
      </aside>

      {/* Right Panel: Auth Card */}
      <main className="lg:col-span-6 flex items-center justify-center p-6 lg:p-14">
        <div className="w-full max-w-[400px]">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-6 h-6 rounded bg-accent text-on-accent inline-flex items-center justify-center shrink-0">
              <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12V4l5 4 5-4v8" />
              </svg>
            </span>
            <span className="text-[15px] font-semibold text-on-canvas tracking-tight">MeetGist</span>
          </div>

        <div className="bg-surface border border-border rounded-[10px] p-7 animate-fade-up delay-200">
            <h1 className="text-[22px] font-semibold text-on-surface tracking-tight">
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="text-[13px] text-muted mt-1">
              {isLogin
                ? 'Sign in to continue to your MeetGist workspace.'
                : 'Start capturing transcripts, slides, and summaries.'}
            </p>

            {/* Segmented Toggle */}
            <div className="grid grid-cols-2 p-1 rounded-[6px] bg-surface-subtle mt-5 mb-5">
              <button
                type="button"
                onClick={() => { setIsLogin(true); setError(''); }}
                className={`py-1.5 text-[12px] font-medium rounded-[4px] transition cursor-pointer ${
                  isLogin ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-subtle hover:text-on-surface'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setIsLogin(false); setError(''); }}
                className={`py-1.5 text-[12px] font-medium rounded-[4px] transition cursor-pointer ${
                  !isLogin ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-subtle hover:text-on-surface'
                }`}
              >
                Create Account
              </button>
            </div>

            {error && (
              <div className="mb-4 px-3 py-2 rounded-[6px] bg-red-50 border border-red-200 text-red-700 text-[12px]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-[12px] font-medium text-on-surface mb-1">Full name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-surface border border-border-strong rounded-[6px] px-3 py-2 text-[13px] text-on-surface placeholder-muted/70 focus:outline-none focus:border-primary"
                  />
                </div>
              )}

              <div>
                <label className="block text-[12px] font-medium text-on-surface mb-1">Work email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-surface border border-border-strong rounded-[6px] px-3 py-2 text-[13px] text-on-surface placeholder-muted/70 focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-on-surface mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-surface border border-border-strong rounded-[6px] px-3 py-2 pr-9 text-[13px] text-on-surface placeholder-muted/70 focus:outline-none focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-on-surface cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 hover:-translate-y-[1px] active:translate-y-0 disabled:opacity-60 text-on-primary font-medium py-2.5 rounded-[6px] text-[13px] transition cursor-pointer mt-2"
              >
                {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-border text-center text-[12px] text-muted">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => { setIsLogin(!isLogin); setError(''); }}
                className="text-on-surface font-medium hover:underline cursor-pointer"
              >
                {isLogin ? 'Create account.' : 'Sign in.'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}