import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const HotelSearch = ({ compact }: { compact?: boolean }) => {
  const [location, setLocation] = useState('')
  const [checkin, setCheckin] = useState('')
  const [checkout, setCheckout] = useState('')
  const [guests, setGuests] = useState('1')
  const navigate = useNavigate()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = new URLSearchParams({ location, checkin, checkout, guests }).toString()
    navigate(`/hotels?${q}`)
  }

  return (
    <form onSubmit={submit} className={compact ? 'space-y-2' : 'space-y-4'}>
      <input
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Location (city or hotel)"
        className="w-full rounded-md border px-3 py-2"
      />
      <div className="grid grid-cols-2 gap-2">
        <input type="date" value={checkin} onChange={(e) => setCheckin(e.target.value)} className="rounded-md border px-3 py-2" />
        <input type="date" value={checkout} onChange={(e) => setCheckout(e.target.value)} className="rounded-md border px-3 py-2" />
      </div>
      <div className="flex items-center justify-between">
        <select value={guests} onChange={(e) => setGuests(e.target.value)} className="rounded-md border px-3 py-2">
          <option value="1">1 guest</option>
          <option value="2">2 guests</option>
          <option value="3">3 guests</option>
          <option value="4">4 guests</option>
        </select>
        <button className="rounded-pill bg-sunrise px-4 py-2 text-white">Search Hotels</button>
      </div>
    </form>
  )
}

export default HotelSearch
