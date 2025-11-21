import { useState } from 'react'
import type { FormEvent } from 'react'
import AnimatedSection from '../components/AnimatedSection'

const About = () => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <div className="space-y-16 bg-foam px-6 pt-10 text-navy md:px-12 lg:px-20">
      <section className="mx-auto max-w-4xl space-y-5 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">About Weave</p>
        <h1 className="text-4xl font-semibold md:text-5xl">
          We started Weave because information isn’t guidance.
        </h1>
        <p className="text-lg text-slate/80">
          Travel tools gave static facts. Nobody stitched community stories, honest budgets, bookings, and
          live support together. So Team Charizard built Weave — a platform that learns from completed
          journeys and makes the next adventure easier, safer, and way more beautiful.
        </p>
      </section>

      <AnimatedSection className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lg">
          <h2 className="text-3xl font-semibold">Mission</h2>
          <p className="mt-4 text-slate/80">
            Weave is the home for travellers who want to see the real story before booking. Community
            journals, 360° visuals, and AI copilots help you anticipate seasons, budgets, logistics, and
            those tiny details that usually derail trips.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-navy/10 bg-foam p-4">
              <p className="text-sm uppercase text-slate/70">Before the trip</p>
              <p>Research + plan + budget in one flow.</p>
            </div>
            <div className="rounded-[1.5rem] border border-navy/10 bg-foam p-4">
              <p className="text-sm uppercase text-slate/70">During the trip</p>
              <p>Live alerts, concierge, and backup bookings.</p>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lg">
          <h2 className="text-3xl font-semibold">Team & Story</h2>
          <p className="mt-4 text-slate/80">
            Team Charizard met while travel hacking in Southeast Asia. We realised we kept asking Instagram
            friends for real feedback—not anonymous reviews—so we built Weave to bottle those conversations
            for everyone.
          </p>
          <ul className="mt-6 space-y-3 text-slate/80">
            <li>• Product designers obsessed with cinematic travel.</li>
            <li>• Engineers who automate Plan B before Plan A fails.</li>
            <li>• Community hosts curating vlogs and live Q&As weekly.</li>
          </ul>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-5xl rounded-[2rem] border border-navy/10 bg-white p-8 shadow-lg">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-ocean/80">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold">Tell us where you want to go next.</h2>
            <p className="mt-4 text-slate/80">
              Drop a note about upcoming trips, collabs, or if you want early access to Weave concierge.
              We normally reply within a day.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate/80">
              <p>Email: hello@weave.travel</p>
              <p>Social: @weavetravel (IG, TikTok, YouTube)</p>
            </div>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              required
              placeholder="Name"
              className="w-full rounded-[1.3rem] border border-navy/10 bg-foam px-4 py-3 text-navy placeholder:text-slate/60 focus:border-ocean outline-none"
            />
            <input
              required
              type="email"
              placeholder="Email"
              className="w-full rounded-[1.3rem] border border-navy/10 bg-foam px-4 py-3 text-navy placeholder:text-slate/60 focus:border-ocean outline-none"
            />
            <input
              placeholder="Travel interests (Japan in spring, Patagonia treks…)"
              className="w-full rounded-[1.3rem] border border-navy/10 bg-foam px-4 py-3 text-navy placeholder:text-slate/60 focus:border-ocean outline-none"
            />
            <textarea
              required
              placeholder="Message"
              rows={4}
              className="w-full rounded-[1.3rem] border border-navy/10 bg-foam px-4 py-3 text-navy placeholder:text-slate/60 focus:border-ocean outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-pill bg-sunrise px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5"
            >
              Send message
            </button>
            {submitted && (
              <p className="rounded-pill border border-sunrise-light/40 bg-sunrise/10 px-4 py-2 text-center text-sm text-sunrise-light transition">
                Message sent — our concierge will reach out soon!
              </p>
            )}
          </form>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default About

