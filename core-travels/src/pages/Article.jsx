import React from 'react'
import { useParams } from 'react-router-dom'

export default function Article(){
  const { slug } = useParams()
  return (
    <div className="bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-semibold">Article: {slug.replace('-', ' ')}</h1>
      <p className="mt-4 text-gray-700">This is a relaxed, friendly placeholder article for "{slug}". Swap with real content when you're ready.</p>
    </div>
  )
}
