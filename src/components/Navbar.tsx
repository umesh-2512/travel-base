import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Bars3Icon, XMarkIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Flights', path: '/flights' },
  { label: 'Hotels', path: '/hotels' },
  { label: 'How it Works', path: '/how-it-works' },
  { label: 'Community Stories', path: '/stories' },
  { label: 'Planner', path: '/planner' },
  { label: 'About', path: '/about' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const baseClasses =
    'px-4 py-2 rounded-pill transition transform duration-200 text-sm font-medium tracking-wide'

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/90 shadow-xl py-2' : 'bg-white py-4',
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 text-navy md:px-6 lg:px-0">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sunrise to-sunrise-light text-midnight shadow-glow">
            <PaperAirplaneIcon className="h-5 w-5 -rotate-12" />
          </div>
          <div>
            <p className="text-xl font-bold leading-none text-navy">Weave</p>
            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-slate/80">
              weaving stories into plans
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                clsx(
                  'text-sm font-medium transition hover:text-ocean',
                  isActive ? 'text-ocean' : 'text-slate/80',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/planner"
            className={clsx(
              baseClasses,
              'bg-sunrise text-white shadow-glow hover:-translate-y-0.5 hover:bg-ocean',
            )}
          >
            Start Planning
          </Link>
        </div>

        <button
          className="rounded-2xl border border-navy/10 p-2 text-navy/70 transition hover:text-navy lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>

        {isOpen && (
          <div className="absolute inset-x-4 top-20 rounded-3xl border border-navy/10 bg-white p-6 shadow-xl lg:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    clsx(
                      'rounded-2xl px-3 py-2 text-sm font-semibold transition hover:bg-foam',
                      isActive ? 'bg-foam text-ocean' : 'text-slate/80',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/planner"
                className="rounded-2xl bg-sunrise px-4 py-3 text-center text-sm font-semibold text-white shadow-glow"
              >
                Start Planning
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar

