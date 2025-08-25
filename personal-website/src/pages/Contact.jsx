import React, { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    setStatus(`Thanks, ${name}! Your message has been received.`);
    event.currentTarget.reset();
  }

  return (
    <section className="py-12 md:py-16 max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Contact</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
        <button type="submit" className="px-4 py-2 rounded bg-primary-600 text-white hover:bg-primary-700">Send</button>
      </form>
      {status && <p className="mt-4 text-green-700">{status}</p>}
    </section>
  );
}