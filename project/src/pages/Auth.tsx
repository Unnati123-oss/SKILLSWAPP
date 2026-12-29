import { useState, type FormEvent } from 'react';
import {
  Eye, EyeOff, ArrowRight, ArrowLeft,
  Check, GraduationCap, Sparkles
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { LogoMark } from '@/components/Visuals';

const teachOptions = [
  'Figma', 'Writing', 'React', 'Photography',
  'Cooking','Public speaking', 'Guitar', 'Illustration',
  'Python', 'JavaScript', 'Java', 'C++', 'Data science',
  'Machine learning', 'Graphic design', 'Video editing',
  'Singing', 'Dancing', 'Chess', 'Yoga', 'Pottery',
  'Gardening', 'Spanish', 'Hindi', 'English',
  'Other'
];

const learnOptions = [
  'Photography', 'Spanish', 'Data science', 'Ceramics',
  'Machine learning', 'Guitar', 'Creative writing', 'Yoga',
  'Figma', 'React', 'Python', 'JavaScript', 'Java', 'C++',
  'Cooking', 'Public speaking', 'Illustration',
  'Graphic design', 'Video editing', 'Singing',
  'Dancing', 'Chess', 'Gardening', 'Hindi', 'English',
  'Other', 'Yoga'
];

export default function Auth({ mode }: { mode: 'login' | 'signup' }) {
  const navigate = useNavigate();
  const isSignup = mode === 'signup';

  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(isSignup ? 1 : 0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [teach, setTeach] = useState<string[]>(['Figma']);
  const [learn, setLearn] = useState<string[]>(['Photography']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Select or deselect skills
  function toggle(
    list: string[],
    value: string,
    setter: (next: string[]) => void
  ) {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  }

  // Connect signup and login to the backend
  async function sendRequest(endpoint: 'signup' | 'login') {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `http://localhost:5001/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
               name: name.trim(),
               email: email.trim().toLowerCase(),
               password,

            // Send selected skills to backend
               skillsToTeach: teach,
               skillsToLearn: learn
  })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Something went wrong.');
        return false;
      }

      return true;
    } catch {
      setError('Backend connection failed. Please start the backend server.');
      return false;
    } finally {
      setLoading(false);
    }
  }

  // Validate email and password before submitting
  async function continueForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (isSignup && !name.trim()) {
      setError('Please enter your name.');
      return;
    }

    // Strong password required during signup
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;

    if (isSignup && !passwordRegex.test(password)) {
      setError(
        'Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.'
      );
      return;
    }

    // Login only needs an existing password
    if (!isSignup && !password) {
      setError('Please enter your password.');
      return;
    }

    // Move to skill selection during signup
    if (isSignup && step === 1) {
      setStep(2);
      return;
    }

    // Login API
    if (!isSignup) {
      const success = await sendRequest('login');

      if (success) {
        navigate('/discover');
      }
    }
  }

  // Signup API after skill selection
  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const success = await sendRequest('signup');

    if (success) {
      navigate('/discover');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />

      <header className="auth-header">
        <Link to="/"><LogoMark /></Link>

        <span>
          {isSignup ? 'Already a member?' : 'New here?'}{' '}
          <Link to={isSignup ? '/login' : '/signup'}>
            {isSignup ? 'Log in' : 'Create an account'}
          </Link>
        </span>
      </header>

      <main className="auth-main">
        <div className="auth-copy">
          <span className="auth-kicker">
            <Sparkles size={15} /> A little more human
          </span>

          <h1>
            {isSignup ? (
              <>Make space for<br /><em>what’s next.</em></>
            ) : (
              <>Welcome back,<br /><em>curious mind.</em></>
            )}
          </h1>

          <p>
            {isSignup
              ? 'Create a profile that makes it easy for the right people to find you.'
              : 'Your people, your projects, and a few good conversations are waiting.'}
          </p>

          <div className="auth-quote">
            <div className="auth-quote-avatars">
              <span className="avatar avatar-sm avatar-blue">AS</span>
              <span className="avatar avatar-sm avatar-coral">DK</span>
              <span className="avatar avatar-sm avatar-gold">RN</span>
            </div>

            <span>
              “Learning feels lighter here.”
              <small>— Dev, SkillSwap member</small>
            </span>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-top">
            <div className="auth-step-indicator">
              <span className="active">01</span>
              {isSignup && (
                <>
                  <i />
                  <span className={step >= 2 ? 'active' : ''}>02</span>
                </>
              )}
            </div>

            <span>
              {isSignup ? `Step ${step} of 2` : 'Welcome back'}
            </span>
          </div>

          {isSignup && step === 2 ? (
            <form onSubmit={handleSignup}>
              <div className="auth-form-heading">
                <h2>Make it yours</h2>
                <p>Pick a few things you can share and want to explore.</p>
              </div>

              <label>
                Things I can teach <span>Select all that fit</span>
              </label>

              <div className="option-grid">
                {teachOptions.map((option) => (
                  <button
                    type="button"
                    key={option}
                    className={`option-chip ${teach.includes(option) ? 'selected' : ''}`}
                    onClick={() => toggle(teach, option, setTeach)}
                  >
                    {teach.includes(option) && <Check size={14} />}
                    {option}
                  </button>
                ))}
              </div>

              <label>
                Things I want to learn <span>Choose your curiosities</span>
              </label>

              <div className="option-grid">
                {learnOptions.map((option) => (
                  <button
                    type="button"
                    key={option}
                    className={`option-chip ${learn.includes(option) ? 'selected' : ''}`}
                    onClick={() => toggle(learn, option, setLearn)}
                  >
                    {learn.includes(option) && <Check size={14} />}
                    {option}
                  </button>
                ))}
              </div>

              {error && <div className="form-error" role="alert">{error}</div>}

              <button
                className="button button-primary button-full"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Enter SkillSwap'}
                <ArrowRight size={16} />
              </button>

              <p className="form-note">
                <GraduationCap size={14} /> You can change these anytime.
              </p>
            </form>
          ) : (
            <form onSubmit={continueForm} noValidate>
              <div className="auth-form-heading">
                <h2>
                  {isSignup ? 'Start with the basics' : 'Log in to your space'}
                </h2>
                <p>
                  {isSignup
                    ? 'Nothing formal. Just enough to get started.'
                    : 'Pick up where your last exchange left off.'}
                </p>
              </div>

              {isSignup && (
                <label>
                  Your name
                  <input
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setError('');
                    }}
                    placeholder="What should we call you?"
                  />
                </label>
              )}

              <label>
                Email address
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError('');
                  }}
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Password
                <span>
                 {!isSignup && (<Link to="/forgot-password">Forgot password?</Link>
                )}
                </span>

                <div className="password-input">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setError('');
                    }}
                    placeholder={isSignup ? 'At least 8 characters' : 'Enter your password'}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </label>

              {isSignup && (
                <p className="form-note">
                  Use 8+ characters with uppercase, lowercase, a number and a special character.
                </p>
              )}

              {error && <div className="form-error" role="alert">{error}</div>}

              <button
                className="button button-primary button-full"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Logging in...' : isSignup ? 'Continue' : 'Log in'}
                <ArrowRight size={16} />
              </button>

              <div className="auth-divider"><span>or</span></div>

              <button
                type="button"
                className="button button-secondary button-full"
                onClick={() => navigate('/discover')}
              >
                Continue with demo <ArrowRight size={16} />
              </button>

              <p className="form-note">
                By continuing, you agree to keep this a kind corner of the internet.
              </p>
            </form>
          )}

          {isSignup && step === 2 && (
            <button
              className="back-link"
              onClick={() => {
                setError('');
                setStep(1);
              }}
            >
              <ArrowLeft size={15} /> Back to basics
            </button>
          )}
        </div>
      </main>
    </div>
  );
}