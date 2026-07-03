import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Sparkles, User, Home, CheckCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const ROLES = [
  { id: 'tenant', label: 'Tenant', desc: 'Looking for a room or flatmate', icon: User },
  { id: 'owner', label: 'Owner', desc: 'Want to list my property', icon: Home },
];

export default function Auth() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'tenant' });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password, form.role);
      } else {
        await register(form);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth page-enter">
      {/* Left Panel */}
      <div className="auth__left">
        <div className="auth__left-bg" />
        <div className="auth__left-content">
          <Link to="/" className="auth__logo">
            <div className="auth__logo-icon"><Sparkles size={20} /></div>
            <span>Room<span className="gradient-text">Match</span> AI</span>
          </Link>
          <h2 className="auth__left-title">
            Your Perfect Home<br />Awaits You.
          </h2>
          <p className="auth__left-sub">
            Join 120,000+ people who found their ideal room and compatible flatmates using AI.
          </p>
          <div className="auth__left-features">
            {['AI-powered compatibility matching', 'Verified listings & owners', 'Real-time chat after acceptance', 'Safe, secure & free to use'].map(f => (
              <div key={f} className="auth__left-feature">
                <CheckCircle size={16} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="auth__right">
        <div className="auth__form-wrap">
          {/* Mode Tabs */}
          <div className="auth__tabs">
            <button
              id="tab-login"
              className={`auth__tab ${mode === 'login' ? 'auth__tab--active' : ''}`}
              onClick={() => setMode('login')}
            >Sign In</button>
            <button
              id="tab-register"
              className={`auth__tab ${mode === 'register' ? 'auth__tab--active' : ''}`}
              onClick={() => setMode('register')}
            >Register</button>
          </div>

          <h1 className="auth__title">
            {mode === 'login' ? 'Welcome back 👋' : 'Create account 🚀'}
          </h1>
          <p className="auth__subtitle text-secondary">
            {mode === 'login'
              ? 'Sign in to access your listings, requests, and chats.'
              : 'Join RoomMatch AI and find your perfect home match.'}
          </p>

          {/* Role Select (register) */}
          {mode === 'register' && (
            <div className="auth__roles">
              {ROLES.map(({ id, label, desc, icon: Icon }) => (
                <button
                  key={id}
                  id={`role-${id}`}
                  className={`auth__role-card ${form.role === id ? 'auth__role-card--active' : ''}`}
                  onClick={() => update('role', id)}
                >
                  <Icon size={20} />
                  <div>
                    <div className="font-semibold">{label}</div>
                    <div className="text-xs text-secondary">{desc}</div>
                  </div>
                  {form.role === id && <CheckCircle size={16} style={{ color: 'var(--color-success)', marginLeft: 'auto' }} />}
                </button>
              ))}
            </div>
          )}

          {/* Form */}
          <form className="auth__form" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input id="auth-name" type="text" className="form-input" placeholder="Pratibha Singh" required value={form.name} onChange={e => update('name', e.target.value)} />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input id="auth-email" type="email" className="form-input" placeholder="you@example.com" required value={form.email} onChange={e => update('email', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="auth__password-wrap">
                <input
                  id="auth-password"
                  type={showPass ? 'text' : 'password'}
                  className="form-input auth__password-input"
                  placeholder={mode === 'register' ? 'Min. 8 characters' : 'Your password'}
                  required
                  minLength={8}
                  value={form.password}
                  onChange={e => update('password', e.target.value)}
                />
                <button type="button" className="auth__pass-toggle" onClick={() => setShowPass(s => !s)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {mode === 'login' && (
              <div className="auth__forgot">
                <a href="#" className="text-sm text-primary">Forgot password?</a>
              </div>
            )}

            {error && (
              <div className="auth__error">⚠️ {error}</div>
            )}

            <button id="auth-submit-btn" type="submit" className="btn btn-primary btn-lg auth__submit-btn" disabled={loading}>
              {loading ? (
                <><span className="animate-spin">◌</span> {mode === 'login' ? 'Signing in...' : 'Creating account...'}</>
              ) : (
                <>{mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={18} /></>
              )}
            </button>

            <p className="auth__switch text-secondary text-sm">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button type="button" className="auth__switch-btn" onClick={() => setMode(m => m === 'login' ? 'register' : 'login')}>
                {mode === 'login' ? 'Register here' : 'Sign in'}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
