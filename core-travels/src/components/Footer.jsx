import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer(){
  return (
    <footer className="bg-coreNavy text-white mt-12 py-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-semibold">Core Travels</h4>
          <p className="mt-2 text-sm text-white/80">Discover your Core memories in paradise — multi-transport bundles for young adults.</p>
        </div>
        <div>
          <h5 className="font-semibold">Links</h5>
          <ul className="mt-2 text-sm">
            <li><Link to="/explore">Explore</Link></li>
            <li className="mt-1"><Link to="/bundles">Bundles</Link></li>
            <li className="mt-1"><Link to="/about">About</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold">Newsletter</h5>
          <p className="mt-2 text-sm text-white/80">Get travel bundles, discounts, and tips.</p>
          <div className="mt-3 flex">
            <input className="p-2 rounded-l-md w-full text-black" placeholder="Your email" />
            <button className="px-3 py-2 rounded-r-md bg-coreCoral">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="mt-6 text-center text-white/80 text-sm">© {new Date().getFullYear()} Core Travels</div>
    </footer>
  )
}
