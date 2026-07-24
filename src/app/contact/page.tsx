"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setMessage("");
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-stone-950">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1600&q=80)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 to-stone-950" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center pt-16 sm:pt-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-amber-50 leading-tight">
            Contact Us
          </h1>
          <p className="mt-4 text-lg text-amber-50/70 max-w-xl mx-auto">
            We&apos;d love to hear from you. Reach out via your preferred channel.
          </p>
        </div>
      </section>

      {/* Quick Contact Buttons */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: "WhatsApp",
                icon: "💬",
                href: "https://wa.me/6287788774623",
                color: "bg-emerald-500 hover:bg-emerald-600",
              },
              {
                label: "Phone",
                icon: "📞",
                href: "tel:+6287788774623",
                color: "bg-blue-500 hover:bg-blue-600",
              },
              {
                label: "Instagram",
                icon: "📸",
                href: "https://instagram.com/thelittleprincecoffee",
                color: "bg-pink-600 hover:bg-pink-700",
              },
              {
                label: "GoFood",
                icon: "🍽️",
                href: "#",
                color: "bg-green-600 hover:bg-green-700",
              },
            ].map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                target={btn.href.startsWith("http") ? "_blank" : undefined}
                rel={btn.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`${btn.color} text-white rounded-2xl p-5 sm:p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-95`}
              >
                <span className="text-2xl sm:text-3xl">{btn.icon}</span>
                <p className="mt-2 text-sm font-semibold">{btn.label}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 sm:p-8">
            <h2 className="text-xl font-serif font-bold text-stone-900 mb-2">
            Send Us a Message
            </h2>
            <p className="text-sm text-stone-500 mb-6">
              Have a question, feedback, or just want to say hi? Drop us a message!
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 hover:border-stone-300 focus:border-amber-700 outline-none transition-all duration-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  Message *
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 hover:border-stone-300 focus:border-amber-700 outline-none transition-all duration-200 text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={!name.trim() || !message.trim()}
                className="w-full sm:w-auto px-8 py-3 bg-amber-700 hover:bg-amber-600 disabled:bg-stone-300 disabled:cursor-not-allowed text-amber-50 font-medium rounded-full transition-all duration-200 active:scale-95"
              >
                Send Message
              </button>
            </form>

            {sent && (
              <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-800 animate-fade-in">
                ✉️ Message sent! We&apos;ll get back to you soon.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Details */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center p-6 sm:p-8 bg-amber-50 rounded-2xl border border-amber-200">
          <h3 className="text-lg font-serif font-bold text-stone-900 mb-4">
            Visit Us
          </h3>
          <p className="text-sm text-stone-600">
            <strong>The Little Prince Coffee</strong>
          </p>
          <p className="text-sm text-stone-500 mt-1">
            Multiple locations across Surabaya, East Java
          </p>
          <p className="text-sm text-stone-500">+62 877-8877-4623</p>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-stone-400">
            <span>Mon–Sat 07.00–21.00</span>
            <span>•</span>
            <span>Sun 07.00–18.00</span>
          </div>
        </div>
      </section>
    </>
  );
}
