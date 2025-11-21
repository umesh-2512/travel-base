import { useLocation } from 'react-router-dom'
import HotelSearch from '../components/HotelSearch'

const useQuery = () => new URLSearchParams(useLocation().search)

const BookHotel = () => {
  const q = useQuery()
  const location = q.get('location') || '—'
  const checkin = q.get('checkin') || '—'
  const checkout = q.get('checkout') || '—'
  const guests = q.get('guests') || '1'

  return (
    <div className="max-w-section mx-auto space-y-8 py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[1.5rem] border p-6">
          <h2 className="text-2xl font-semibold">Search Hotels</h2>
          <p className="mt-2 text-sm text-slate/70">Compare trusted stays and flexible cancellation.</p>
          <div className="mt-4">
            <HotelSearch />
          </div>
        </div>
        <div className="rounded-[1.5rem] border p-6 bg-foam">
          <h3 className="text-lg font-semibold">Preview</h3>
          <p className="mt-2 text-sm text-slate/80">Location: {location}</p>
          <p className="text-sm text-slate/80">Check-in: {checkin}</p>
          <p className="text-sm text-slate/80">Check-out: {checkout}</p>
          <p className="text-sm text-slate/80">Guests: {guests}</p>
          <div className="mt-4 rounded-md bg-white p-3 shadow-sm">
            <p className="text-sm">Mock hotel results will appear here after search.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookHotel
