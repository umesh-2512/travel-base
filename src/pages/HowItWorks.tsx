import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { howItWorksSteps } from '../data/content'

const HowItWorks = () => {
  return (
    <div className="space-y-20 bg-foam px-6 pt-6 text-navy md:px-12 lg:px-20">
      <section className="mx-auto max-w-5xl space-y-6 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">How it Works</p>
        <h1 className="text-4xl font-semibold md:text-5xl">One-stop planning meets community insight.</h1>
        <p className="text-lg text-slate/80">
          Travel planning usually means juggling anonymous reviews, spreadsheets, and too many tabs. Weave
          blends planning, booking, real stories, and live support so your trip feels curated before you
          even zip the suitcase.
        </p>
      </section>

      <AnimatedSection className="mx-auto max-w-4xl">
        <div className="glass rounded-[2rem] border border-navy/10 bg-white p-10 text-navy shadow-lg">
          <div className="relative">
            <div className="absolute left-5 top-0 h-full w-[2px] bg-gradient-to-b from-sunrise to-transparent md:left-10" />
            <div className="space-y-12">
              {howItWorksSteps.map((step, idx) => (
                <div key={step.title} className="relative flex gap-4 md:gap-10">
                  <div className="relative z-10 mt-1 h-8 w-8 flex-shrink-0 rounded-full bg-sunrise/20 text-center text-sm font-semibold leading-8 text-ocean">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate/60">Step {idx + 1}</p>
                    <h3 className="mt-2 text-2xl font-semibold">{step.title}</h3>
                    <p className="mt-3 text-slate/80">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <motion.div
          className="rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lg"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">AI assistant</p>
          <h2 className="mt-3 text-3xl font-semibold">Chat with your travel co-pilot</h2>
          <div className="mt-6 space-y-4 rounded-[1.5rem] bg-foam p-5">
            <p className="text-xs uppercase text-slate/80">You</p>
            <p className="text-sm text-slate/90">
              “We’re landing in Queenstown in May. What’s the must-do and what’s worth skipping if we only
              have three days?”
            </p>
          </div>
          <div className="mt-4 space-y-4 rounded-[1.5rem] bg-sunrise/10 p-5">
            <p className="text-xs uppercase text-sunrise">Weave AI</p>
            <ul className="space-y-2 text-sm text-navy/80">
              <li>• Suggests itineraries sourced from 87 May journeys.</li>
              <li>• Shows packing list + weather risk (snow on Day 2).</li>
              <li>• Offers instant booking for heli-hike slots with backup plan.</li>
            </ul>
          </div>
        </motion.div>
        <motion.div
          className="rounded-[2rem] border border-navy/10 bg-gradient-to-b from-white to-foam p-6 shadow-inner"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">Unified dashboard</p>
          <h2 className="mt-3 text-3xl font-semibold">Plan, book, monitor—same canvas</h2>
          <div className="mt-6 grid gap-4">
            <div className="rounded-[1.5rem] bg-white p-4 shadow-sm">
              <p className="text-sm text-slate/70">Calendar view</p>
              <div className="mt-3 grid grid-cols-7 gap-2 text-center text-xs text-slate/70">
                {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day) => (
                  <span key={day} className="rounded-full bg-foam py-2">
                    {day}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-sunrise/10 p-4">
                <p className="text-sm font-semibold text-navy">Flights & stays</p>
                <p className="mt-2 text-xs text-slate/80">NZ853 · Arrive 09:45 · Lakeside loft</p>
              </div>
              <div className="rounded-[1.5rem] bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold text-navy">Map view</p>
                <p className="mt-2 text-xs text-slate/80">Pinned activities + transfer reminders</p>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-navy/10 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold text-navy">Live trip support</p>
              <p className="mt-2 text-xs text-slate/80">
                Snowstorm watch · Suggesting 2 indoor experiences. Tap to rebook.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                {['Change hotel', 'Find nearby activity', 'Rebook transport'].map((action) => (
                  <button
                    key={action}
                    className="rounded-pill border border-navy/10 px-4 py-2 text-slate/80 hover:border-ocean hover:text-ocean"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatedSection>
    </div>
  )
}

export default HowItWorks

