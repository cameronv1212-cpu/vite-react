import React, { useState } from 'react'
import BundleCard from '../components/BundleCard'
import bundles from '../data/bundles'

export default function Bundles(){
  const [filter, setFilter] = useState('All')
  const regions = ['All', ...Array.from(new Set(bundles.map(b => b.region)))]
  const filtered = filter === 'All' ? bundles : bundles.filter(b => b.region === filter)

  return (
    <div>
      <h1 className="text-2xl font-semibold">Core Bundles</h1>
      <p className="text-gray-600 mt-1">One click. One plan. One relaxed trip.</p>

      <div className="mt-4 flex gap-3 items-center">
        <label className="text-sm">Filter by region:</label>
        <select value={filter} onChange={e=>setFilter(e.target.value)} className="p-2 border rounded">
          {regions.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map(b => <BundleCard key={b.id} b={b} />)}
      </div>
    </div>
  )
}
