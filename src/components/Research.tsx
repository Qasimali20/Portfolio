import { PROFILE_DATA } from "@/data/profile";
import { BookOpenText, MapPin } from "lucide-react";
import Reveal from "./Reveal";

export default function Research() {
  return (
    <section id="research" className="py-24 px-4">
      <Reveal>
        <h2 className="gradient-purple font-display font-bold text-4xl sm:text-5xl text-center">
          Research &amp; Publications
        </h2>
        <p className="mt-5 text-slate-400 text-center text-lg">
          Peer-reviewed work at the intersection of deep learning and healthcare
        </p>
      </Reveal>

      <div className="mt-16 max-w-3xl mx-auto space-y-8">
        {PROFILE_DATA.publications.map((pub) => (
          <Reveal key={pub.title}>
            <div className="glass glass-hover p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center shrink-0">
                  <BookOpenText className="w-6 h-6 text-white" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="text-white font-display font-semibold text-lg leading-snug">{pub.title}</h3>
                  <p className="mt-1 text-blue-400 text-sm">{pub.venue}</p>
                  <p className="mt-1 text-slate-500 text-sm flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {pub.location} &middot; {pub.year}
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2">
                {pub.highlights.map((h) => (
                  <li key={h} className="text-slate-400 text-sm leading-relaxed flex gap-2">
                    <span className="text-fuchsia-400 mt-1">&#9656;</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
