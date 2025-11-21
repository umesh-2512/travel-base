import { motion } from 'framer-motion'
import { MapPinIcon, VideoCameraIcon, SparklesIcon } from '@heroicons/react/24/outline'

const HeroVisual = () => {
  return (
    <div className="flex w-full flex-col gap-5 rounded-[2.2rem] border border-white/10 bg-hero-gradient/90 p-6 text-white shadow-glass sm:p-8">
      <motion.div
        className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6 shadow-inner"
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-sunrise-light/30 p-2 text-sunrise-light">
              <MapPinIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.45em] text-white/50">Itinerary preview</p>
              <p className="text-2xl font-semibold text-white">Lisbon Journey</p>
            </div>
          </div>
          <span className="rounded-pill bg-white/10 px-3 py-1 text-xs text-white/70">6 days</span>
        </div>
        <div className="mt-6 space-y-4">
          {[
            { day: 'Day 1', plan: 'Alfama + Tram 28' },
            { day: 'Day 2', plan: 'Sintra palaces' },
            { day: 'Day 3', plan: 'Surf + LX Factory' },
          ].map((stop, index) => (
            <div key={stop.day} className="flex items-center gap-4">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-xs font-semibold text-white">
                {stop.day}
                {index < 2 && (
                  <span className="absolute -bottom-5 h-6 w-px bg-white/10" aria-hidden />
                )}
              </div>
              <div>
                <p className="text-sm text-white/60">What to expect</p>
                <p className="text-base font-semibold text-white">{stop.plan}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2">
        <motion.div
          className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5 text-white/80 shadow-glass"
          whileHover={{ y: -5 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-sunrise/30 p-2 text-sunrise">
              <VideoCameraIcon className="h-5 w-5" />
            </div>
            <p className="text-sm font-semibold text-white">Community vlogs</p>
          </div>
          <p className="mt-3 text-sm text-white/75 leading-relaxed">
            “Here’s how Porto looks in March — pack layers and ride the sunset cruise. Cafés stay open late
            so you can thaw out after the river walk.”
          </p>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((item) => (
                <img
                  key={item}
                  className="h-9 w-9 rounded-full border border-white/10 object-cover"
                  src={`https://i.pravatar.cc/100?img=${item + 20}`}
                  alt="traveller avatar"
                />
              ))}
            </div>
            <span className="text-xs text-white/60">3 travellers · Spring 2024</span>
          </div>
        </motion.div>
        <motion.div
          className="rounded-[1.6rem] border border-sunrise/40 bg-sunrise/15 p-5 text-white shadow-glow"
          whileHover={{ y: -5 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/15 p-2 text-sunrise">
              <SparklesIcon className="h-5 w-5" />
            </div>
            <p className="text-sm font-semibold text-white">AI Checks</p>
          </div>
          <ul className="mt-3 space-y-3 text-sm text-white/85">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Cost check: <strong className="text-white">$1,480</strong> for 6 days
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Weather alert: swap hike to Day 4
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Mistake to avoid: book Douro cruise ahead
            </li>
          </ul>
          <button className="mt-5 w-full rounded-[1.2rem] bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/30">
            Apply suggestions
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default HeroVisual

