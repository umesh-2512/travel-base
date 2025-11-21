import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import HeroVisual from '../components/HeroVisual'
import { painPoints, bigIdeaSteps, usps, personas } from '../data/content'

const bookingHighlights = [
  {
    title: 'Flights that flex with you',
    body: 'Compare real budgets, switch fares mid-trip, and let Weave auto-check you in.',
  },
  {
    title: 'Stay collections you can trust',
    body: 'Browse hotels, homestays, and co-living spots pulled from finished journeys.',
  },
  {
    title: 'Curated packages & add-ons',
    body: 'Bundle transport, activities, insurance, and concierge support in one tap.',
  },
]

const Home = () => {
  return (
    <div className="space-y-24 bg-foam text-navy">
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-foam to-driftwood px-6 pt-8 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <p className="text-sm uppercase tracking-[0.4em] text-sunrise-light/80">
              weaving stories into plans
            </p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
              Plan smarter trips from real traveller stories.
            </h1>
            <p className="text-lg text-slate/80 md:text-xl">
              Travel booking and planning is chaotic. Weave blends real community journeys, vlogs, AI
              guidance, and now built-in flight, hotel, and package booking so you can design and adjust
              everything from one gorgeous dashboard.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/planner"
                className="rounded-pill bg-sunrise px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-ocean"
              >
                Start Planning
              </Link>
              <Link
                to="/stories"
                className="rounded-pill border border-navy/10 px-6 py-3 text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:border-ocean"
              >
                Browse Real Trips
              </Link>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate/80">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((item) => (
                  <img
                    key={item}
                    src={`https://i.pravatar.cc/100?img=${item + 30}`}
                    alt="traveller avatar"
                    className="h-10 w-10 rounded-full border border-white object-cover"
                  />
                ))}
              </div>
              <p>
                Community + AI + real itineraries <span className="text-ocean">before, during, after</span>{' '}
                your trip.
              </p>
            </div>
          </motion.div>
          <motion.div
            className="flex-1 w-full lg:max-w-md"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.9, ease: 'easeOut' }}
          >
            <HeroVisual />
          </motion.div>
        </div>
        <div className="pointer-events-none absolute -right-32 top-16 h-72 w-72 rounded-full bg-sunrise/20 blur-[120px]" />
      </section>

      <AnimatedSection className="section-padding bg-white">
        <div className="max-w-section space-y-8">
          <div className="flex flex-col gap-3 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">All-in-one booking</p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Book flights, hotels, and curated packages without leaving Weave.
            </h2>
            <p className="text-slate/80">
              Plan a route, lock the essentials, and keep a concierge-level view of every confirmation.
              Add-ons like transfers, insurance, and guided days sit beside your itinerary so nothing feels
              fragmented.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {bookingHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.5rem] border border-navy/10 bg-foam p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-sm uppercase tracking-[0.3em] text-slate/60">Booking</p>
                <h3 className="mt-3 text-xl font-semibold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm text-slate/80">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-white">
        <div className="max-w-section space-y-10">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">Problems</p>
            <h2 className="mt-2 text-3xl font-semibold md:text-4xl">
              Travelling is expensive and planning is stressful because…
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {painPoints.map((point) => (
              <div
                key={point.title}
                className="rounded-[1.5rem] border border-navy/10 bg-foam p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-3xl">{point.icon}</p>
                <p className="mt-4 text-lg font-semibold">{point.title}</p>
                <p className="mt-2 text-sm text-slate/80">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-white">
        <div className="max-w-section space-y-10">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">The idea</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Our Big Idea</h2>
            <p className="mt-4 text-slate/80 md:text-lg">
              Weave is powered by raw traveller experiences. We collect real journeys to plan your next trip,
              fix repeat mistakes, and visualise every day before you pay.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {bigIdeaSteps.map((step, idx) => (
              <div key={step.title} className="rounded-[1.7rem] border border-navy/10 bg-foam p-6 shadow-sm">
                <p className="text-sm uppercase tracking-[0.4em] text-ocean/70">Step {idx + 1}</p>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm text-slate/80">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-cloud">
        <div className="max-w-section space-y-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">differentiators</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">What makes Weave different</h2>
            </div>
            <Link
              to="/stories"
              className="rounded-pill border border-navy/10 px-5 py-2 text-sm font-semibold text-navy hover:border-ocean hover:text-ocean"
            >
              Explore journeys
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {usps.map((usp, idx) => (
              <motion.div
                key={usp.title}
                className="rounded-[1.7rem] border border-navy/10 bg-white p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <p className="text-sm uppercase tracking-[0.3em] text-slate/60">Feature</p>
                <h3 className="mt-3 text-xl font-semibold">{usp.title}</h3>
                <p className="mt-3 text-sm text-slate/80">{usp.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-white">
        <div className="max-w-section space-y-8">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">travellers</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Built for travellers like you</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {personas.map((persona) => (
              <div
                key={persona.label}
                className="rounded-[1.5rem] border border-navy/10 bg-foam p-5 text-center transition hover:-translate-y-1 hover:border-ocean/50"
              >
                <p className="text-lg font-semibold">{persona.label}</p>
                <p className="mt-2 text-sm text-slate/80">{persona.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-padding bg-cloud">
        <div className="max-w-section rounded-[2rem] border border-sunrise/30 bg-white p-10 text-center shadow-glow">
          <p className="text-sm uppercase tracking-[0.4em] text-slate/70">Next step</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl text-navy">Weave stories with us.</h2>
          <p className="mt-4 text-slate/80 md:text-lg">
            Join a community where itineraries come from completed journeys, budgets are honest, and support
            never leaves you stranded.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/stories"
              className="rounded-pill border border-navy/10 px-6 py-3 text-sm font-semibold text-navy hover:border-ocean hover:text-ocean"
            >
              Explore Journeys
            </Link>
            <Link
              to="/about"
              className="rounded-pill bg-sunrise px-6 py-3 text-sm font-semibold text-white shadow-glow hover:-translate-y-0.5"
            >
              Join the Community
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default Home

