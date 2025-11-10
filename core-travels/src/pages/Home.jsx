import React from 'react'
import { Link } from 'react-router-dom'
import BundleCard from '../components/BundleCard'
import bundles from '../data/bundles'

export default function Home(){
  const featured = bundles.slice(0,3)
  return (
    <div>
      <section className="bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=60')] bg-cover rounded-lg overflow-hidden">
        <div className="bg-[rgba(11,37,69,0.6)] p-12 rounded-lg">
          <h1 className="text-white text-4xl font-bold">Discover your Core memories in paradise</h1>
          <p className="text-white/90 mt-4 max-w-xl">Plan your perfect trip — flights, trains, buses, and cars all in one bundle. Relax — we’ll handle the details.</p>
          <div className="mt-6 flex gap-4">
            <Link to="/bundles" className="px-5 py-3 rounded bg-coreCoral text-white">Start Planning</Link>
            <Link to="/explore" className="px-5 py-3 rounded border border-white/30 text-white/90">Explore Destinations</Link>
          </div>
        </div>
      </section>

      <section className="mt-8 bg-white rounded p-6 shadow">
        <h2 className="text-xl font-semibold">How it works — quick</h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center bg-coreTurq text-white">1</div>
            <h3 className="mt-3 font-semibold">Choose your path</h3>
            <p className="text-sm text-gray-600 mt-1">Browse curated routes or build your own.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center bg-coreTurq text-white">2</div>
            <h3 className="mt-3 font-semibold">We build your bundle</h3>
            <p className="text-sm text-gray-600 mt-1">Core finds the best mix of transport & stays for you.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center bg-coreTurq text-white">3</div>
            <h3 className="mt-3 font-semibold">Book once, go anywhere</h3>
            <p className="text-sm text-gray-600 mt-1">One payment (mock), one itinerary, zero stress.</p>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Featured Bundles</h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {featured.map(b => <BundleCard key={b.id} b={b} />)}
        </div>
        <div className="mt-4 text-center">
          <Link to="/bundles" className="px-5 py-3 rounded bg-coreCoral text-white">View All Bundles</Link>
        </div>
      </section>
    </div>
  )
}
