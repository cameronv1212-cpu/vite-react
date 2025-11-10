import React from 'react'

export default function About(){
  return (
    <div>
      <h1 className="text-2xl font-semibold">Built by travelers, for travelers</h1>
      <p className="mt-4 text-gray-700">We started Core Travels to make exploring the world simple, affordable, and exciting again. Two college friends who loved travel but hated juggling tabs — so we built a platform that handles it all. Discover your Core. Travel smart and relaxed.</p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded p-4 shadow">
          <h3 className="font-semibold">Our Mission</h3>
          <p className="text-sm text-gray-600 mt-2">Make multi-transport travel accessible and affordable for young adults worldwide.</p>
        </div>
        <div className="bg-white rounded p-4 shadow">
          <h3 className="font-semibold">Our Values</h3>
          <p className="text-sm text-gray-600 mt-2">Affordability, community, sustainability, and clarity.</p>
        </div>
        <div className="bg-white rounded p-4 shadow">
          <h3 className="font-semibold">The Team</h3>
          <p className="text-sm text-gray-600 mt-2">Cameron & Co. — founders and lifelong explorers.</p>
        </div>
      </div>
    </div>
  )
}
