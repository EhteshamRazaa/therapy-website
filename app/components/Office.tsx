import Image from "next/image";
import Reveal from "./Reveal";

export default function Office() {
  return (
    <section
      id="office"
      className="py-24 md:py-32 bg-slate-50 border-b"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* TEXT — animated */}
          <Reveal>
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] text-emerald-600">
                Our Office
              </span>

              <h2 className="text-3xl md:text-4xl font-semibold text-slate-800">
                A Thoughtfully Designed Healing Space
              </h2>

              <p className="text-base text-slate-600 leading-relaxed">
                Our therapy office is designed to feel warm, calm, and welcoming
                from the moment you step inside. Soft lighting, comfortable
                seating, and a peaceful atmosphere help create a space where you
                can relax and focus on yourself.
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                Every detail has been carefully chosen to support emotional
                safety, privacy, and open conversation — so you can feel truly
                at ease during your sessions.
              </p>
            </div>
          </Reveal>

          {/* IMAGE — animated */}
          <Reveal>
            <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[420px] border border-slate-200 bg-white p-6">
              <Image
                src="/images/office.jpg"
                alt="Therapy office interior"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
