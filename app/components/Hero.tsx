import Image from "next/image";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center border-b bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Text */}
          <Reveal>
            <div className="space-y-8">
              <span className="text-xs uppercase tracking-[0.2em] text-emerald-600">
                Therapy & Mental Wellness
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-800">
                A Safe Space to Heal, Grow, and Thrive
              </h1>

              <p className="text-base md:text-lg max-w-xl text-slate-600">
                Compassionate, evidence-based therapy designed to support your
                emotional well-being.
              </p>
            </div>
          </Reveal>

          {/* Image (NO animation) */}
          <div className="relative w-full h-[280px] sm:h-[360px] lg:h-[520px] border border-slate-200 bg-white p-6">
            <Image
              src="/images/hero.jpg"
              alt="Therapy session"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
