import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="border-t border-navy/10 bg-white px-6 py-12 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4 text-slate">
        <div>
          <p className="text-2xl font-semibold text-navy">Weave</p>
          <p className="mt-2 text-sm text-slate/80">
            Weave stories into every journey. Community-powered planning, booking, and real support
            before, during, and after your trips.
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-slate/60">Product</p>
          <Link to="/how-it-works" className="block text-slate/80 hover:text-ocean">
            How it works
          </Link>
          <Link to="/planner" className="block text-slate/80 hover:text-ocean">
            Planner
          </Link>
          <Link to="/stories" className="block text-slate/80 hover:text-ocean">
            Community
          </Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-slate/60">Company</p>
          <Link to="/about" className="block text-slate/80 hover:text-ocean">
            About
          </Link>
          <a href="mailto:hello@weave.travel" className="block text-slate/80 hover:text-ocean">
            Contact
          </a>
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-slate/60">Help</p>
          <a className="block text-slate/80 hover:text-ocean" href="#">
            FAQs
          </a>
          <a className="block text-slate/80 hover:text-ocean" href="#">
            Support
          </a>
          <p className="text-xs text-slate/60">© {new Date().getFullYear()} Weave</p>
        </div>
      </div>
      <p className="mt-10 text-center text-sm text-slate/60">
        “Weave stories into every journey.”
      </p>
    </footer>
  )
}

export default Footer

