import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FlightSearch = ({ compact }: { compact?: boolean }) => {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [depart, setDepart] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const navigate = useNavigate()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    // For now, send query params to booking page
    const q = new URLSearchParams({ from, to, depart, return: returnDate }).toString()
    navigate(`/flights?${q}`)
  }

  return (
    <form onSubmit={submit} className={compact ? 'space-y-2' : 'space-y-4'}>
      <div className="grid grid-cols-2 gap-2">
        <input
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          placeholder="From"
          className="rounded-md border px-3 py-2"
        />
        <input
          value={to}
          onChange={(e) => setTo(e.target.value)}
          placeholder="To"
          className="rounded-md border px-3 py-2"
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input
          type="date"
          value={depart}
          onChange={(e) => setDepart(e.target.value)}
          className="rounded-md border px-3 py-2"
        />
        <input
          type="date"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          className="rounded-md border px-3 py-2"
        />
      </div>
      <div className="flex items-center justify-between">
        <button className="rounded-pill bg-sunrise px-4 py-2 text-white">Search Flights</button>
        {!compact && <p className="text-sm text-slate/70">Fast, multi-airline results</p>}
      </div>
    </form>
  )
}

export default FlightSearch
