import React, { useState } from 'react'
import bundles from '../data/bundles'

export default function Booking(){
  const [form, setForm] = useState({name:'',email:'',bundleId:bundles[0]?.id || '', travelers:1, date:''})
  const [sent, setSent] = useState(false)

  function submit(e){
    e.preventDefault()
    setSent(true)
    setForm({name:'',email:'',bundleId:bundles[0]?.id || '', travelers:1, date:''})
  }

  return (
    <div className="bg-white p-6 rounded shadow max-w-2xl">
      <h2 className="text-xl font-semibold">Mock Booking</h2>
      {sent && <div className="mt-3 p-3 bg-green-100 text-green-800 rounded">Booking mock submitted. Integrate payment provider to accept payments.</div>}
      <form className="mt-4 space-y-3" onSubmit={submit}>
        <div>
          <label className="text-sm">Full name</label>
          <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full p-2 border rounded mt-1" />
        </div>
        <div>
          <label className="text-sm">Email</label>
          <input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full p-2 border rounded mt-1" />
        </div>
        <div>
          <label className="text-sm">Choose a bundle</label>
          <select value={form.bundleId} onChange={e=>setForm({...form,bundleId:e.target.value})} className="w-full p-2 border rounded mt-1">
            {bundles.map(b => <option key={b.id} value={b.id}>{b.title} — ${b.price}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm">Travelers</label>
            <input required type="number" min="1" value={form.travelers} onChange={e=>setForm({...form,travelers:e.target.value})} className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="text-sm">Departure date</label>
            <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} className="w-full p-2 border rounded mt-1" />
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button type="submit" className="px-4 py-2 rounded bg-coreCoral text-white">Confirm (Mock)</button>
        </div>
      </form>
    </div>
  )
}
