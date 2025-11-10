import React, { useState } from 'react'

export default function Contact(){
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({name:'', email:'', message:''})

  function submit(e){
    e.preventDefault()
    // Placeholder behavior: show a success message. Integrate EmailJS or backend later.
    setSent(true)
    setForm({name:'',email:'',message:''})
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <form className="bg-white rounded p-6 shadow" onSubmit={submit}>
        <h2 className="text-xl font-semibold">Let’s build your next adventure</h2>
        {sent && <div className="mt-3 p-3 bg-green-100 text-green-800 rounded">Thanks! Your message was received (placeholder).</div>}
        <label className="block mt-4 text-sm">Name</label>
        <input className="w-full p-2 border rounded" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <label className="block mt-3 text-sm">Email</label>
        <input className="w-full p-2 border rounded" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <label className="block mt-3 text-sm">Message</label>
        <textarea className="w-full p-2 border rounded" rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} />
        <button className="mt-4 px-4 py-2 rounded bg-coreCoral text-white">Send Message</button>
      </form>

      <div>
        <h3 className="text-lg font-semibold">Core Travels HQ</h3>
        <p className="text-sm text-gray-600 mt-2">Virtual / Remote — serving young travelers worldwide</p>
        <div className="mt-4">
          <a className="inline-block mr-3" href="#">Instagram</a>
          <a className="inline-block mr-3" href="#">TikTok</a>
          <a className="inline-block" href="#">LinkedIn</a>
        </div>
      </div>
    </div>
  )
}
