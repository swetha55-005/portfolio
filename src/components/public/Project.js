import React from 'react'

export const Project = () => {
  return (
    <div>
        <div className="bg-slate-900 text-white min-h-screen flex flex-col items-center p-10">
  <h1 className="text-4xl font-bold mb-8">My Projects</h1>
  <p className="text-lg text-center max-w-2xl mb-10 leading-relaxed">
    Here are some of the projects I’ve worked on. Each one helped me learn new technologies 
    and improve my problem-solving skills. I enjoy building creative, responsive, and 
    user-friendly web applications.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform">
      <h2 className="text-2xl font-semibold mb-3">Portfolio Website</h2>
      <p className="text-gray-300 mb-3">
        A personal portfolio built using React, Tailwind CSS, and JavaScript to showcase my skills, 
        projects, and achievements.
      </p>
      <a href="#" className="text-blue-400 hover:underline">View Project →</a>
    </div>

    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform">
      <h2 className="text-2xl font-semibold mb-3">AI Learning Companion</h2>
      <p className="text-gray-300 mb-3">
        An AI-based project designed to help rural students learn interactively 
        with Tamil voice recognition and mood-based personalization.
      </p>
      <a href="#" className="text-blue-400 hover:underline">View Project →</a>
    </div>

    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform">
      <h2 className="text-2xl font-semibold mb-3">To-Do App</h2>
      <p className="text-gray-300 mb-3">
        A simple and elegant task management app built with React that allows 
        users to add, edit, and delete daily tasks.
      </p>
      <a href="#" className="text-blue-400 hover:underline">View Project →</a>
    </div>
  </div>
</div>

    </div>
  )
}
