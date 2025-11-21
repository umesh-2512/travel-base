import { useLocation } from 'react-router-dom'
import FlightSearch from '../components/FlightSearch'

const useQuery = () => new URLSearchParams(useLocation().search)

const BookFlight = () => {
  const q = useQuery()
  const from = q.get('from') || '—'
  const to = q.get('to') || '—'
  const depart = q.get('depart') || '—'
  const ret = q.get('return') || '—'

  return (
    <div className="max-w-section mx-auto space-y-8 py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[1.5rem] border p-6">
          <h2 className="text-2xl font-semibold">Search Flights</h2>
          <p className="mt-2 text-sm text-slate/70">Find the best fares and flexible options.</p>
          <div className="mt-4">
            <FlightSearch />
          </div>
        </div>
        <div className="rounded-[1.5rem] border p-6 bg-foam">
          <h3 className="text-lg font-semibold">Preview</h3>
          <p className="mt-2 text-sm text-slate/80">From: {from}</p>
          <p className="text-sm text-slate/80">To: {to}</p>
          <p className="text-sm text-slate/80">Depart: {depart}</p>
          <p className="text-sm text-slate/80">Return: {ret}</p>
          <div className="mt-4 rounded-md bg-white p-3 shadow-sm">
            <p className="text-sm">Mock fare results will appear here after search.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookFlight
