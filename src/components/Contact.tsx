"use client";
import { PROFILE_DATA } from "@/data/profile";
import { MessageSquare, Send, Mail, GitFork, MapPin, Bot, GraduationCap } from "lucide-react";

/** Simple "in" badge for the LinkedIn row. */
function InBadge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor" fontFamily="sans-serif">in</text>
    </svg>
  );
}
import { useState } from "react";
import Reveal from "./Reveal";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // No backend needed: opens the visitor's mail client pre-filled.
  const handleSend = () => {
    const subject = encodeURIComponent(`Portfolio message from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE_DATA.emails.primary}?subject=${subject}&body=${body}`;
  };

  const rows = [
    { icon: Mail, bg: "from-pink-500 to-rose-500", label: PROFILE_DATA.emails.primary, href: `mailto:${PROFILE_DATA.emails.primary}` },
    // { icon: GraduationCap, bg: "from-teal-400 to-emerald-500", label: PROFILE_DATA.emails.academic, href: `mailto:${PROFILE_DATA.emails.academic}` },
    { icon: GitFork, bg: "from-slate-500 to-slate-700", label: "GitHub Profile", href: PROFILE_DATA.socials.github },
    { icon: InBadge, bg: "from-blue-500 to-blue-700", label: "LinkedIn Profile", href: PROFILE_DATA.socials.linkedin },
    { icon: MapPin, bg: "from-violet-500 to-purple-700", label: PROFILE_DATA.location },
  ];

  const inputClasses =
    "w-full rounded-lg bg-[#0a0b22]/70 border border-slate-700/60 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500/40 transition-colors";

  return (
    <section id="contact" className="py-24 px-4">
      <Reveal>
        <h2 className="gradient-pink font-display font-bold text-4xl sm:text-5xl text-center">
          Get In Touch
        </h2>
        <p className="mt-5 text-slate-400 text-center text-lg">
          Have an AI problem worth solving? Let&rsquo;s talk.
        </p>
      </Reveal>

      <div className="mt-16 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
        {/* Message form */}
        <Reveal>
          <div className="glass p-8">
            <h3 className="flex items-center gap-3 text-white font-display font-semibold text-lg">
              <MessageSquare className="w-5 h-5 text-blue-400" /> Send a Message
            </h3>
            <div className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                aria-label="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClasses}
              />
              <input
                type="email"
                placeholder="Your Email"
                aria-label="Your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClasses}
              />
              <textarea
                placeholder="Your Message"
                aria-label="Your message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClasses} resize-none`}
              />
              <button
                onClick={handleSend}
                className="w-full flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white
                bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 hover:opacity-90 active:scale-[0.99] transition"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </div>
          </div>
        </Reveal>

        {/* Connect column */}
        <Reveal delay={120}>
          <div className="flex flex-col items-center">
            {/* <div className="w-36 h-36 rounded-full bg-gradient-to-br from-indigo-600/50 via-purple-700/40 to-pink-600/30 border border-indigo-400/25 flex items-center justify-center shadow-[0_0_40px_-10px_rgba(139,92,246,0.6)]">
              <Bot className="w-16 h-16 text-slate-200" strokeWidth={1.4} />
            </div> */}
            {/* <p className="mt-6 text-slate-300 italic">&ldquo;Ready to turn your ideas into intelligent systems.&rdquo;</p> */}
            {/* <h3 className="mt-8 text-white font-display font-bold text-xl">Connect With Me</h3> */}

            <div className="mt-6 w-full space-y-4">
              {rows.map(({ icon: Icon, bg, label, href }) => {
                const content = (
                  <div className="glass glass-hover flex items-center gap-4 px-5 py-4">
                    <span className={`w-10 h-10 rounded-full bg-gradient-to-br ${bg} flex items-center justify-center shrink-0`}>
                      <Icon className="w-5 h-5 text-white" strokeWidth={1.8} />
                    </span>
                    <span className="text-slate-300 text-sm">{label}</span>
                  </div>
                );
                return href ? (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block">
                    {content}
                  </a>
                ) : (
                  <div key={label}>{content}</div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="mt-24 pt-8 border-t border-slate-800/60 text-center">
        {/* <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} {PROFILE_DATA.name}. Built with Next.js &mdash; engineering intelligence into products.
        </p> */}
      </footer>
    </section>
  );
}
