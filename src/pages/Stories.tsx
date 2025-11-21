import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { stories } from '../data/content'

const filters = ['Destination', 'Budget', 'Traveller type', 'Season']

const Stories = () => {
  const [activeFilter, setActiveFilter] = useState('Destination')

  return (
    <div className="space-y-16 bg-foam px-6 pt-10 text-navy md:px-12 lg:px-20">
      <section className="mx-auto max-w-5xl space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">
          Community-powered journeys
        </p>
        <h1 className="text-4xl font-semibold md:text-5xl">Real journeys from real travellers.</h1>
        <p className="text-lg text-slate/80">
          Browse vlogs, budgets, packing lists, and real itineraries from our community. Every story fuels
          better planning, honest cost breakdowns, and season-based expectations.
        </p>
      </section>

      <AnimatedSection className="mx-auto max-w-4xl">
        <div className="flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-pill border px-5 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? 'border-ocean bg-ocean/10 text-ocean'
                  : 'border-navy/10 text-slate/80 hover:text-navy'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story, idx) => (
            <motion.div
              key={story.title}
              className="group overflow-hidden rounded-[1.5rem] border border-navy/10 bg-white shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <div className="relative">
                <img src={story.image} alt={story.title} className="h-56 w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100">
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 text-xs">
                    {story.tags.map((tag) => (
                      <span key={tag} className="rounded-pill bg-white/80 px-3 py-1 text-navy">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-2 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate/60">Story</p>
                <h3 className="text-xl font-semibold">{story.title}</h3>
                <p className="text-sm text-slate/80">{story.type}</p>
                <button className="text-sm font-semibold text-ocean hover:text-sunrise">
                  View journey →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-6xl rounded-[2rem] border border-navy/10 bg-white p-8 shadow-lg">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">Story detail layout</p>
            <h2 className="mt-3 text-3xl font-semibold">Preview how a single journey unfolds.</h2>
            <p className="mt-4 text-slate/80">
              Every story shares immersive visuals, day-by-day breakdowns, cost transparency, packing tips,
              and “mistakes we made” so newcomers avoid the same pitfalls.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] border border-navy/10 bg-foam p-4">
                <p className="text-sm text-slate/70">360° Visuals</p>
                <p className="text-navy">Compare seasons before booking.</p>
              </div>
              <div className="rounded-[1.5rem] border border-navy/10 bg-foam p-4">
                <p className="text-sm text-slate/70">Packing intel</p>
                <p className="text-navy">Know what to carry for treks or city breaks.</p>
              </div>
            </div>
          </div>
          <div className="space-y-4 rounded-[1.5rem] bg-foam p-6">
            <h3 className="text-xl font-semibold">Template Modules</h3>
            <ul className="space-y-3 text-sm text-slate/80">
              <li>• Daily itinerary timeline with video embeds.</li>
              <li>• Packing tips & “things we’d do differently”.</li>
              <li>• Cost breakdown cards: stays, food, transport, activities.</li>
              <li>• Save-to-planner button to remix into your own plan.</li>
            </ul>
            <button className="w-full rounded-pill bg-sunrise px-6 py-3 text-sm font-semibold text-white shadow-glow">
              Start remixing stories
            </button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default Stories

