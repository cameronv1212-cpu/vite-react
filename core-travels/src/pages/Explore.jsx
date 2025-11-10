import React from 'react'
import { Link } from 'react-router-dom'
import bundles from '../data/bundles'
import BundleCard from '../components/BundleCard'

export default function Explore(){
  const regions = Array.from(new Set(bundles.map(b => b.region)))
  return (
    <div>
      <h1 className="text-2xl font-semibold">Find your next Core destination</h1>
      <p className="text-gray-600 mt-1">Search by country, vibe, or experience.</p>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4">
        {regions.map(r => <Link key={r} to="/bundles" className="bg-white p-4 rounded shadow text-center hover:shadow-md">{r}</Link>)}
      </div>

      <div className="mt-8">
        <h3 className="font-semibold">Popular picks</h3>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {bundles.slice(0,6).map(b => <BundleCard key={b.id} b={b} />)}
        </div>
      </div>
    </div>
  )
}
