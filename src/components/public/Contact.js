import React from 'react'

export const Contact = () => {
  return (
    <div>
        <div className="bg-slate-900 text-white min-h-screen flex flex-col items-center justify-center p-10">
  <h1 className="text-4xl font-bold mb-6">Contact Me</h1>
  <p className="text-lg max-w-2xl text-center leading-relaxed mb-6">
    I’d love to hear from you! Whether you have a question, want to collaborate, or just want to say hello,
    feel free to reach out using the details below.
  </p>

  <div className="text-center space-y-3">
    <p>Email: <span className="text-blue-400">swetha@example.com</span></p>
    <p>Phone: <span className="text-blue-400">+91 98765 43210</span></p>
    <p>Location: <span className="text-blue-400">Tamil Nadu, India</span></p>
  </div>

  <p className="mt-8 text-center text-gray-400">
    You can also find me on social media for updates and project showcases.
  </p>
</div>

    </div>
  )
}
