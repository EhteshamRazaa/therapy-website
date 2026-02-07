import Image from "next/image";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 border-b bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Image (NO animation) */}
        <div className="relative w-full h-[280px] sm:h-[340px] lg:h-[380px] border border-slate-200 bg-slate-50 p-6">
          <Image
            src="/images/about.jpg"
            alt="Therapist office"
            fill
            className="object-cover"
          />
        </div>

        {/* Text */}
        <Reveal>
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-emerald-600">
              About Me
            </span>

            <h2 className="text-3xl md:text-4xl font-semibold text-slate-800">
              Dedicated to Your Mental Well-Being
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              I provide a supportive, confidential environment where clients feel
              safe, heard, and understood.
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              My approach focuses on building trust, encouraging self-awareness,
              and helping you develop practical tools for emotional balance.
            </p>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
