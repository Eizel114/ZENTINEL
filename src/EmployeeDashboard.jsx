import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  LuCircleHelp,
  LuHistory,
  LuLayoutGrid,
  LuLogOut,
  LuMoon,
  LuMonitor,
  LuPanelLeft,
  LuSun,
  LuWrench,
} from 'react-icons/lu'
import { ShieldLogo, Wordmark } from './Brand.jsx'
import './employee-dashboard.css'

const navItems = [
  { id: 'overview', label: 'Overview', icon: LuLayoutGrid },
  { id: 'fixGuides', label: 'Fix guides', icon: LuWrench, count: 2 },
  { id: 'history', label: 'History', icon: LuHistory },
  { id: 'help', label: 'Help & IT support', icon: LuCircleHelp },
]

const user = {
  name: 'Juan Dela Cruz',
  firstName: 'Juan',
  initials: 'JD',
  email: 'juan.delacruz@zentinel.demo',
}

const MOBILE_QUERY = '(max-width: 720px)'
const SCAN_PATTERN = [1, 2, 3, 0, 1, 2, 1, 2, 3]
const SCAN_PARTICLES = Array.from({ length: 10 }, (_, index) => index * 36)

function greetingFor(hour) {
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

function ScanLoader() {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    const startedAt = performance.now()
    const intervalId = window.setInterval(() => {
      setElapsed(Math.floor((performance.now() - startedAt) / 100))
    }, 100)
    return () => window.clearInterval(intervalId)
  }, [])

  const timeLabel = elapsed < 600
    ? `${(elapsed / 10).toFixed(1)}s`
    : `${Math.floor(elapsed / 600)}m ${((elapsed % 600) / 10).toFixed(1)}s`

  return (
    <div className="ed-scan-loader" role="status" aria-label="Scanning in progress">
      <span className="ed-lattice" aria-hidden="true">
        {SCAN_PATTERN.map((delay, index) => (
          <span
            className="ed-lattice-cell"
            key={index}
            style={{ animationDelay: `${delay * 150}ms` }}
          />
        ))}
      </span>
      <span className="ed-scan-label">Scanning...</span>
      <span className="ed-scan-time" aria-hidden="true">{timeLabel}</span>
    </div>
  )
}

export default function EmployeeDashboard({ onSignOut }) {
  const [activePage, setActivePage] = useState('overview')
  const [isDark, setIsDark] = useState(() => localStorage.getItem('zentinel-theme') === 'dark')
  const [scanPhase, setScanPhase] = useState('ready')
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches,
  )
  const [collapsed, setCollapsed] = useState(isMobile)
  // Bumped each time the sidebar opens so the wordmark remounts and replays its intro.
  const [logoRun, setLogoRun] = useState(0)

  useEffect(() => {
    if (!collapsed) setLogoRun((run) => run + 1)
  }, [collapsed])

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY)
    const update = (event) => {
      setIsMobile(event.matches)
      setCollapsed(event.matches)
    }
    mediaQuery.addEventListener('change', update)
    return () => mediaQuery.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (scanPhase !== 'burst') return undefined

    const timeoutId = window.setTimeout(() => setScanPhase('scanning'), 760)
    return () => window.clearTimeout(timeoutId)
  }, [scanPhase])

  const toggleSidebar = () => setCollapsed((value) => !value)

  const selectPage = (page) => {
    setActivePage(page)
    if (isMobile) setCollapsed(true)
  }

  const toggleTheme = (event) => {
    const newIsDark = !isDark
    const applyTheme = () => {
      setIsDark(newIsDark)
      localStorage.setItem('zentinel-theme', newIsDark ? 'dark' : 'light')
    }

    if (
      typeof document.startViewTransition !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      applyTheme()
      return
    }

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = bounds.left + bounds.width / 2
    const y = bounds.top + bounds.height / 2
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )
    const root = document.documentElement
    root.style.setProperty('--ed-theme-x', `${x}px`)
    root.style.setProperty('--ed-theme-y', `${y}px`)
    root.style.setProperty('--ed-theme-radius', `${radius}px`)
    root.style.setProperty('--ed-theme-duration', '420ms')
    root.dataset.themeTransition = 'active'

    const transition = document.startViewTransition(() => flushSync(applyTheme))
    const cleanup = () => {
      delete root.dataset.themeTransition
      root.style.removeProperty('--ed-theme-x')
      root.style.removeProperty('--ed-theme-y')
      root.style.removeProperty('--ed-theme-radius')
      root.style.removeProperty('--ed-theme-duration')
    }
    transition.finished.then(cleanup, cleanup)
  }

  const startScanPreview = () => {
    setScanPhase(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'scanning' : 'burst',
    )
  }

  const now = new Date()
  const dateLabel = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  const pageTitle = navItems.find((item) => item.id === activePage)?.label ?? 'Overview'

  return (
    <div className={`employee-dashboard${collapsed ? ' is-collapsed' : ''}${isDark ? ' is-dark' : ''}`}>
      <aside
        className="ed-sidebar"
        aria-label="Employee navigation"
        aria-hidden={isMobile && collapsed}
        inert={isMobile && collapsed}
      >
        <div className="ed-brand">
          <span className="ed-brand-logo"><ShieldLogo /></span>
          <span className="ed-brand-name"><Wordmark key={logoRun} /></span>
        </div>

        <nav className="ed-nav">
          <div className="ed-nav-group">
            {navItems.map(({ id, label, icon: Icon, count }) => (
              <button
                type="button"
                key={id}
                className={`ed-nav-item${activePage === id ? ' is-active' : ''}`}
                onClick={() => selectPage(id)}
                aria-current={activePage === id ? 'page' : undefined}
                data-tooltip={label}
              >
                <Icon className="ed-nav-icon" aria-hidden="true" />
                <span className="ed-nav-label">{label}</span>
                {count != null && <span className="ed-nav-count">{count}</span>}
              </button>
            ))}
          </div>

          <div className="ed-pc-card" data-tooltip="This PC · Medium risk">
            <span className="ed-pc-icon" aria-hidden="true">
              <LuMonitor />
              <span className="ed-pc-dot" />
            </span>
            <div className="ed-pc-copy">
              <p className="ed-pc-label">This PC</p>
              <span className="ed-risk-badge">Medium risk</span>
              <p className="ed-pc-next">Next check: tomorrow, 9:00 AM</p>
            </div>
          </div>
        </nav>

        <div className="ed-sidebar-footer">
          <div className="ed-user">
            <span className="ed-avatar" aria-hidden="true">{user.initials}</span>
            <span className="ed-user-copy">
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </span>
            <button
              type="button"
              className="ed-logout"
              onClick={onSignOut}
              aria-label="Sign out"
              title={collapsed ? undefined : 'Sign out'}
              data-tooltip="Sign out"
            >
              <LuLogOut aria-hidden="true" />
            </button>
          </div>
        </div>

        <button
          type="button"
          className="ed-rail"
          tabIndex={-1}
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
        />
      </aside>

      {isMobile && !collapsed && (
        <button type="button" className="ed-scrim" onClick={() => setCollapsed(true)} aria-label="Close sidebar" />
      )}

      <main className="ed-main">
        <header className="ed-header">
          <button
            type="button"
            className="ed-trigger"
            onClick={toggleSidebar}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
          >
            <LuPanelLeft aria-hidden="true" />
          </button>
          <span className="ed-header-divider" aria-hidden="true" />
          <h2 className="ed-header-title">{pageTitle}</h2>
          <button
            type="button"
            className="ed-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            aria-pressed={isDark}
            title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
          >
            {isDark ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
          </button>
        </header>

        <section className="ed-content" key={activePage}>
          <p className="ed-date">{dateLabel}</p>
          <h1>{activePage === 'overview' ? `${greetingFor(now.getHours())}, ${user.firstName}.` : pageTitle}</h1>
          <p className="ed-description">
            {activePage === 'overview'
              ? 'Your workstation security workspace stays in place while the navigation folds down to a focused icon rail.'
              : `This is a preview of ${pageTitle}. No account data is connected yet.`}
          </p>
          {activePage === 'overview' && (
            <>
              <div className="ed-scan-wrap">
                {scanPhase === 'scanning' ? (
                  <ScanLoader />
                ) : (
                  <button
                    type="button"
                    className={`ed-scan-button${scanPhase === 'burst' ? ' is-bursting' : ''}`}
                    onClick={startScanPreview}
                    disabled={scanPhase === 'burst'}
                  >
                    <span>SCAN NOW</span>
                    {scanPhase === 'burst' && (
                      <span className="ed-scan-particles" aria-hidden="true">
                        {SCAN_PARTICLES.map((angle) => (
                          <span key={angle} style={{ '--ed-particle-angle': `${angle}deg` }} />
                        ))}
                      </span>
                    )}
                  </button>
                )}
              </div>
            </>
          )}
        </section>
        {activePage === 'overview' && <hr className="ed-scan-divider" aria-hidden="true" />}
      </main>
    </div>
  )
}
