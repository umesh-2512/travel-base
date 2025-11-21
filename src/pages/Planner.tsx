import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { plannerCards } from '../data/content'

const costBreakdown = [
  { label: 'Flights', amount: '$640', percent: 32 },
  { label: 'Stays', amount: '$520', percent: 26 },
  { label: 'Experiences', amount: '$410', percent: 21 },
  { label: 'Food & local', amount: '$330', percent: 21 },
]

const Planner = () => {
  return (
    <div className="space-y-16 bg-foam px-6 pt-10 text-navy md:px-12 lg:px-20">
      <section className="mx-auto max-w-5xl space-y-5 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">Planner / Dashboard</p>
        <h1 className="text-4xl font-semibold md:text-5xl">Plan, book, adjust—all in one canvas.</h1>
        <p className="text-lg text-slate/80">
          Bring itineraries, bookings, budgets, and live alerts into a single dashboard that actually
          helps—because it’s fuelled by completed trips and community support.
        </p>
      </section>

      <AnimatedSection className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <motion.div
          className="rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lg"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-ocean/80">Planner overview</p>
          <h2 className="mt-3 text-3xl font-semibold">Dashboard mockup</h2>
          <div className="mt-6 grid gap-4">
            <div className="rounded-[1.5rem] bg-foam p-4">
              <div className="flex items-center justify-between">
                <p className="text-slate/70">Upcoming trips</p>
                <button className="text-xs text-ocean">View all</button>
              </div>
              <p className="mt-3 text-xl font-semibold text-navy">Iceland Glow Run</p>
              <p className="text-sm text-slate/70">Feb 12 — Feb 19 · Solo</p>
              <div className="mt-4 flex gap-2 text-xs text-slate/80">
                <span className="rounded-pill bg-white px-3 py-1 shadow-sm">Snowmobile</span>
                <span className="rounded-pill bg-white px-3 py-1 shadow-sm">Blue Lagoon</span>
                <span className="rounded-pill bg-white px-3 py-1 shadow-sm">Glacier walk</span>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {['Flights', 'Stays', 'Local rides'].map((card) => (
                <div key={card} className="rounded-[1.2rem] border border-navy/10 bg-white p-4 text-sm shadow-sm">
                  <p className="text-slate/70">{card}</p>
                  <p className="mt-2 font-semibold">
                    {card === 'Flights' ? 'NZ853 booked' : card === 'Stays' ? 'Lakeside loft' : 'Transfer set'}
                  </p>
                  <button className="mt-2 text-xs text-ocean">Edit</button>
                </div>
              ))}
            </div>
            <div className="rounded-[1.5rem] border border-navy/10 bg-foam p-4">
              <p className="text-sm font-semibold text-navy">AI Suggestions</p>
              <ul className="mt-3 space-y-2 text-sm text-slate/80">
                <li>• Swap glacier hike to Day 4 to avoid storm.</li>
                <li>• Budget buffer: add $90 for night market crawl.</li>
                <li>• Auto-check in 24h before departure.</li>
              </ul>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="space-y-6 rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lg"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          {plannerCards.map((card) => (
            <div key={card.title} className="rounded-[1.3rem] border border-navy/10 bg-foam p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate/70">{card.title}</p>
              <p className="mt-3 text-lg font-semibold text-navy">{card.detail}</p>
            </div>
          ))}
        </motion.div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lg">
          <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">Budget intelligence</p>
          <h2 className="mt-3 text-3xl font-semibold">Real cost breakdowns</h2>
          <p className="mt-3 text-slate/80">
            Costs aren’t estimates—they’re aggregated from travellers like you. Adjust sliders and see
            how budget shifts impact stays, activities, and contingency buffers.
          </p>
          <div className="mt-6 space-y-4">
            {costBreakdown.map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm text-slate/80">
                  <span>{item.label}</span>
                  <span>{item.amount}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-foam">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sunrise to-sunrise-light"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lg">
          <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">Live support</p>
          <h2 className="mt-3 text-3xl font-semibold">Real-time plan changes</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-[1.5rem] border border-navy/10 bg-foam p-4">
              <p className="text-sm font-semibold text-navy">Weather alert</p>
              <p className="mt-2 text-sm text-slate/80">
                Queenstown forecast shifted. Move canyon swing to Saturday, add wine tour backup.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {['Change hotel', 'Nearby activity', 'Rebook transport'].map((action) => (
                <button
                  key={action}
                  className="rounded-[1.3rem] border border-navy/10 bg-foam px-4 py-3 text-sm font-semibold text-navy transition hover:-translate-y-1 hover:border-ocean"
                >
                  {action}
                </button>
              ))}
            </div>
            <div className="rounded-[1.5rem] bg-sunrise/10 p-4">
              <p className="text-sm font-semibold text-navy">Live concierge</p>
              <p className="mt-2 text-sm text-navy/80">
                “Flight NZ853 delayed 45 min. Taxi pickup auto-adjusted. Tap to confirm.”
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default Planner

