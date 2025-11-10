import React from 'react'
import { Link } from 'react-router-dom'

const posts = [
  {slug:'train-europe', title:'How to Travel Europe by Train on a Budget', excerpt:'Everything you need to know to hop across Europe without breaking the bank.'},
  {slug:'student-destinations', title:'Top 10 Student Destinations for Under $500', excerpt:'Affordable trips that still feel like a dream.'}
]

export default function Blog(){
  return (
    <div>
      <h1 className="text-2xl font-semibold">Stories from the Core</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map(p => (
          <article key={p.slug} className="bg-white rounded p-4 shadow">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{p.excerpt}</p>
            <Link to={`/blog/${p.slug}`} className="mt-3 inline-block text-coreNavy">Read more →</Link>
          </article>
        ))}
      </div>
    </div>
  )
}
