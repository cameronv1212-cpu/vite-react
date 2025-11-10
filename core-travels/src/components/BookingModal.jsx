import React from 'react'

export default function BookingModal({open, onClose, bundle}){
  if(!open) return null
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-xl w-full p-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold">Book: {bundle.title}</h2>
            <p className="text-sm text-gray-600 mt-1">{bundle.route.join(' → ')}</p>
          </div>
          <button onClick={onClose} className="text-gray-500">Close</button>
        </div>

        <form className="mt-4 space-y-3" onSubmit={(e)=>{e.preventDefault(); alert('Booking mock confirmed — integrate payment provider later.'); onClose();}}>
          <div>
            <label className="text-sm">Full name</label>
            <input required className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="text-sm">Email</label>
            <input required type="email" className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="text-sm">Travelers</label>
            <input required type="number" min="1" defaultValue={1} className="w-full p-2 border rounded mt-1" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded bg-coreCoral text-white">Confirm (Mock)</button>
          </div>
        </form>
      </div>
    </div>
  )
}
