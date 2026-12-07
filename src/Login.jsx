/* ---------- Text ---------- */
import { useState } from 'react'
import TextType from './TextType.jsx'
import Threads from './Threads.jsx'
import LiquidButton from './LiquidButton.jsx'
import CountUp from './CountUp.jsx'
import { ConveyorLoop } from './ConveyorLoop.jsx'
import { SlArrowRightCircle } from 'react-icons/sl'
import { GrUserAdmin } from 'react-icons/gr'
import { GoPerson } from 'react-icons/go'

const t = {
  welcome: 'Welcome back',
  roleLabel: 'I am signing in as',
  roles: { employee: 'Employee', head: 'Department Head' },
  idLabel: 'Username',
  pwLabel: 'Password',
  remember: 'Keep me signed in on this PC',
  forgot: 'Forgot password?',
  signIn: 'Sign in',
  errEmpty: 'Please enter your username and your password.',
  errBad: 'That username and password don’t match. Try again, or ask your IT contact.',
  help: 'Need help signing in? Contact your IT team.',
  privacy:
    'Zentinel never reads your passwords or personal files. Scan results are anonymized, in line with RA 10173 (Data Privacy Act).',
  heroA: 'Know your PC’s risk.',
  heroB: 'Fix it in plain steps.',
  heroSub: 'An AI-assisted workstation security check for every computer in your office.',
}

const securityStats = [
  {
    key: 'credentials',
    to: 19.2,
    suffix: ' million',
    display: '19.2 million',
    description: 'credentials compromised and 255 data breach incidents in the Philippines in the first half of 2026',
  },
  {
    key: 'scams',
    to: 121.8,
    prefix: '₱',
    suffix: 'b',
    display: '₱121.8b',
    description: 'lost to consumer scams',
  },
  {
    key: 'phishing',
    to: 16619,
    display: '16,619',
    description: 'phishing attacks and 21 ransomware incidents nationwide during the six-month period.',
  },
  {
    key: 'fraud',
    to: 603,
    prefix: '₱',
    suffix: 'b',
    display: '₱603b',
    description: 'at risk from digital fraud.',
  },
]

function SecurityStats({ mobile = false }) {
  return (
    <section
      className={`stats-card ${mobile ? 'stats-card--mobile' : 'stats-card--desktop'}`}
      aria-label="Cybersecurity figures in the Philippines"
    >
      {securityStats.map((stat) => (
        <article className="stat" key={stat.key}>
          <div className="stat-value">
            <CountUp
              from={0}
              to={stat.to}
              mode="roll"
              easing="easeOut"
              format="decimal"
              separator=","
              prefix={stat.prefix}
              suffix={stat.suffix}
              direction="up"
              duration={1.8}
              delay={0}
              trigger="view"
              replayOnHover
              className="count-up-text"
            />
            <span className="sr-only">{stat.display}</span>
          </div>
          <p>{stat.description}</p>
        </article>
      ))}
    </section>
  )
}

/* ---------- Small icons (inline SVG, no dependencies) ---------- */
const ShieldLogo = () => (
  <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true">
    <path d="M13 1 2 5v8c0 7.2 4.7 13.6 11 16 6.3-2.4 11-8.8 11-16V5L13 1Z" fill="#111" />
    <path d="M13 3.6 4.2 6.8V13c0 5.9 3.7 11.2 8.8 13.4V3.6Z" fill="#3a3a3a" />
    <rect x="9" y="13" width="8" height="7" rx="1.2" fill="#fff" />
    <path d="M10.5 13v-2a2.5 2.5 0 0 1 5 0v2" stroke="#fff" strokeWidth="1.6" fill="none" />
    <circle cx="13" cy="16.5" r="1" fill="#111" />
  </svg>
)

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const EyeOffIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" x2="22" y1="2" y2="22" />
  </svg>
)

const RoleIcon = ({ role }) => {
  if (role === 'employee')
    return <GoPerson size={16} aria-hidden="true" />
  if (role === 'head')
    return <GrUserAdmin size={16} aria-hidden="true" />
}

/* "Zentinel" wordmark: each letter blurs in while sliding up */
const Wordmark = () => (
  <span className="wordmark" aria-label="Zentinel">
    {'Zentinel'.split('').map((ch, i) => (
      <span
        key={i}
        className={`char ${i < 3 ? 'zen' : ''}`}
        style={{ animationDelay: `${i * 0.06}s` }}
        aria-hidden="true"
      >
        {ch}
      </span>
    ))}
  </span>
)

/* ---------- Page ---------- */
export default function Login() {
  const [started, setStarted] = useState(false)
  const [role, setRole] = useState('employee')
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!userId.trim() || !password) {
      setError(t.errEmpty)
      return
    }
    setError('')
    setLoading(true)
    // TODO: replace with the real sign-in request (use t.errBad on failure).
    setTimeout(() => setLoading(false), 1200)
  }

  return (
    <div className="page">
      <div className="threads-background" aria-hidden="true">
        <Threads
          color="#52525b"
          lineCount={90}
          thickness={0.6}
          softness={1.3}
          amplitude={1.7}
          distance={0.4}
          waves={1.05}
          speed={0.6}
          split={0.04}
          fray={0.5}
          angle={25}
          taper={0.85}
          brightness={1.4}
          parting={0}
          enableMouseInteraction
          fade={0}
          opacity={1}
        />
      </div>

      {/* ---------- Left: brand panel ---------- */}
      <aside className="brand">

        <div className="brand-top">
          <ShieldLogo />
          <Wordmark />
        </div>

        <div className="brand-foot">© 2026 Foursight · Zentinel</div>
      </aside>

      <div className={`brand-mid ${started ? 'is-started' : ''}`}>
        <TextType
          as="h1"
          text={[t.heroA, t.heroB]}
          typingSpeed={75}
          pauseDuration={1500}
          deletingSpeed={50}
          deleteMode="backspace"
          typeEffect="none"
          mistakes={0}
          cursorStyle="underscore"
          cursorGlide
          showCursor
          cursorColor="currentColor"
          prefixColor="currentColor"
          cursorBlinkDuration={0.5}
          cursorCharacter="_"
          prefix=""
        />
        <p>{t.heroSub}</p>
        <div className="liquid-actions" inert={started}>
          <LiquidButton onClick={() => setStarted(true)}>
            Login <SlArrowRightCircle aria-hidden="true" />
          </LiquidButton>
        </div>
        {started && <SecurityStats />}
      </div>

      {/* ---------- Right: form (pops up after clicking Login) ---------- */}
      <main className="panel">
        <form
          className={`card ${started ? 'is-open' : ''}`}
          onSubmit={handleSubmit}
          noValidate
          aria-hidden={!started}
          inert={!started}
        >
          <div className="mobile-brand">
            <ShieldLogo />
            <Wordmark />
          </div>

          <h2>{t.welcome}</h2>

          <fieldset className="roles">
            <legend>{t.roleLabel}</legend>
            <div className="role-options" data-selected={role}>
              <span className="role-slider" aria-hidden="true" />
              {Object.entries(t.roles).map(([key, label]) => (
                <label key={key} className={`role ${role === key ? 'on' : ''}`}>
                  <input
                    type="radio"
                    name="role"
                    value={key}
                    checked={role === key}
                    onChange={() => setRole(key)}
                  />
                  <RoleIcon role={key} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field">
            <span>{t.idLabel}</span>
            <input
              type="text"
              autoComplete="username"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              aria-invalid={!!error && !userId}
            />
          </label>

          <label className="field">
            <span>{t.pwLabel}</span>
            <div className="pw">
              <input
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!error && !password}
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw((v) => !v)}
                aria-pressed={showPw}
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </label>

          <div className="row">
            <label className="check">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span className="check-box" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              {t.remember}
            </label>
            <a className="link" href="#">{t.forgot}</a>
          </div>

          {error && <div className="error" role="alert">{error}</div>}

          <button type="submit" className="btn" disabled={loading}>
            {loading ? <ConveyorLoop /> : t.signIn}
          </button>

          <p className="help">{t.help}</p>
          <p className="privacy">{t.privacy}</p>
        </form>
        {started && <SecurityStats mobile />}
      </main>
    </div>
  )
}
