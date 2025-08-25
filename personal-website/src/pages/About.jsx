import React from 'react';

export default function About() {
  const skills = ['JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Vite'];
  return (
    <section className="py-12 md:py-16">
      <h2 className="text-2xl font-bold mb-6">About Me</h2>
      <p className="text-gray-700 mb-8 max-w-3xl">
        I'm a passionate frontend developer focused on crafting clean, user-friendly interfaces.
        I love turning ideas into real products using modern tools and best practices.
      </p>
      <h3 className="text-xl font-semibold mb-4">Skills</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {skills.map((skill) => (
          <div key={skill} className="px-3 py-2 rounded border bg-white text-gray-800 text-sm">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}