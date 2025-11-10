import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header(){
  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-coreNavy text-white font-bold">C</div>
          <div className="text-lg font-semibold">Core Travels</div>
        </Link>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <NavLink to="/explore" className={({isActive}) => isActive ? 'text-coreNavy font-medium' : 'hover:text-gray-600'}>Explore</NavLink>
          <NavLink to="/bundles" className={({isActive}) => isActive ? 'text-coreNavy font-medium' : 'hover:text-gray-600'}>Bundles</NavLink>
          <NavLink to="/blog" className={({isActive}) => isActive ? 'text-coreNavy font-medium' : 'hover:text-gray-600'}>Blog</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'text-coreNavy font-medium' : 'hover:text-gray-600'}>About</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'text-coreNavy font-medium' : 'hover:text-gray-600'}>Contact</NavLink>
          <Link to="/bundles" className="ml-4 px-4 py-2 rounded-md bg-coreCoral text-white">Start Planning</Link>
        </nav>

        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}

function MobileMenu(){
  const [open, setOpen] = React.useState(false)
  return (
    <div>
      <button onClick={()=>setOpen(!open)} aria-label="menu" className="p-2">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 6H20M4 12H20M4 18H20" stroke="#0B2545" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      {open && (
        <div className="absolute right-4 mt-2 bg-white rounded shadow p-4 w-48">
          <Link to="/explore" className="block py-1" onClick={()=>setOpen(false)}>Explore</Link>
          <Link to="/bundles" className="block py-1" onClick={()=>setOpen(false)}>Bundles</Link>
          <Link to="/blog" className="block py-1" onClick={()=>setOpen(false)}>Blog</Link>
          <Link to="/about" className="block py-1" onClick={()=>setOpen(false)}>About</Link>
          <Link to="/contact" className="block py-1" onClick={()=>setOpen(false)}>Contact</Link>
        </div>
      )}
    </div>
  )
}
