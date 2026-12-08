/* Zentinel brand marks, shared by the login page and the dashboards.
   Styles (.wordmark, .char, char-in animation) live in login.css, which is loaded globally. */

export const ShieldLogo = () => (
  <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true">
    <path d="M13 1 2 5v8c0 7.2 4.7 13.6 11 16 6.3-2.4 11-8.8 11-16V5L13 1Z" fill="#111" />
    <path d="M13 3.6 4.2 6.8V13c0 5.9 3.7 11.2 8.8 13.4V3.6Z" fill="#3a3a3a" />
    <rect x="9" y="13" width="8" height="7" rx="1.2" fill="#fff" />
    <path d="M10.5 13v-2a2.5 2.5 0 0 1 5 0v2" stroke="#fff" strokeWidth="1.6" fill="none" />
    <circle cx="13" cy="16.5" r="1" fill="#111" />
  </svg>
)

/* "Zentinel" wordmark: each letter blurs in while sliding up */
export const Wordmark = () => (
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
