import React from 'react'
import { Link } from 'react-router-dom'
import { currency } from '../utils/format'

export default function BundleCard({b}){
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <img src={b.image} alt={b.title} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{b.title}</h3>
        <p className="text-sm text-gray-600 mt-1">{b.route.join(' → ')}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-gray-700">{b.transports.join(' + ')}</span>
          <div className="text-right">
            <div className="font-semibold">{currency(b.price)}</div>
            <Link to={`/bundles/${b.id}`} className="mt-2 inline-block px-3 py-1 rounded text-sm bg-coreCoral text-white">View</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
