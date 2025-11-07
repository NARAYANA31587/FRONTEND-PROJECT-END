import React from 'react'

export default function About(){
  return (
    <section id="about" className="container about">
      <h2>Project overview</h2>
      <p>Create a web app that teaches users about Indian culture, historical sites, and famous monuments. The app includes interactive features, virtual tours, and detailed information to help users learn and explore Indian heritage.</p>

      <ul className="bullets">
        <li><strong>Admin:</strong> Manage content and user interactions and ensure accuracy of information.</li>
        <li><strong>Cultural Enthusiast:</strong> Explore content, participate in virtual tours, and engage in cultural discussions.</li>
        <li><strong>Content Creator:</strong> Develop and update educational content, create interactive features, and manage virtual tours.</li>
        <li><strong>Tour Guide:</strong> Provide insights and detailed information during virtual tours, and answer user queries.</li>
      </ul>
    </section>
  )
}
