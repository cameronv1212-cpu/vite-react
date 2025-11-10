import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import bundles from '../data/bundles'
import { currency } from '../utils/format'
import BookingModal from '../components/BookingModal'

export default function BundleDetail(){
  const { id } = useParams()
  const b = bundles.find(x => String(x.id) === String(id))
  const [open, setOpen] = useState(false)

  if(!b) return (<div>Bundle not found. <Link to="/bundles" className="text-coreCoral">Back to bundles</Link></div>)

  return (
    <div className="bg-white p-6 rounded shadow">
      <BookingModal open={open} onClose={()=>setOpen(false)} bundle={b} />
      <div className="grid md:grid-cols-3 gap-6">
        <img src={b.image} alt={b.title} className="w-full h-64 object-cover rounded" />
        <div className="md:col-span-2">
          <h1 className="text-2xl font-semibold">{b.title}</h1>
          <p className="text-sm text-gray-600 mt-2">{b.description}</p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div><strong>Route:</strong> {b.route.join(' → ')}</div>
            <div><strong>Transports:</strong> {b.transports.join(', ')}</div>
            <div><strong>Duration:</strong> {b.duration_days} days</div>
            <div><strong>Price:</strong> {currency(b.price)}</div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold">Itinerary</h4>
            <ul className="mt-2 list-disc list-inside text-sm text-gray-700">
              {b.itinerary.map(it => <li key={it.day}><strong>Day {it.day}:</strong> {it.text}</li>)}
            </ul>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button onClick={()=>setOpen(true)} className="px-4 py-2 rounded bg-coreCoral text-white">Book Now</button>
            <Link to="/bundles" className="text-coreNavy">Back to bundles</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
