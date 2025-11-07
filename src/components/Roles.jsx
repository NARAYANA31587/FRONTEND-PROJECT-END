import React from 'react'

export default function Roles(){
  return (
    <section id="roles" className="container roles">
      <h2>Roles</h2>
      <div className="grid roles-grid">
        <article className="card">
          <h3>Admin</h3>
          <p>Manage content, moderate contributions, and verify accuracy.</p>
        </article>
        <article className="card">
          <h3>Cultural Enthusiast</h3>
          <p>Explore content and participate in virtual tours and cultural discussions.</p>
        </article>
        <article className="card">
          <h3>Content Creator</h3>
          <p>Create interactive educational content and manage virtual tours.</p>
        </article>
        <article className="card">
          <h3>Tour Guide</h3>
          <p>Lead virtual tours and provide detailed insights about monuments.</p>
        </article>
      </div>
    </section>
  )
}
