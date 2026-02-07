import Image from "next/image";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 border-b bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">

        {/* Section Header */}
        <Reveal>
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-emerald-600">
              Services
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-800">
              Therapy Services
            </h2>
            <p className="text-base text-slate-600 max-w-2xl mx-auto">
              Supportive, evidence-based therapy tailored to your needs.
            </p>
          </div>
        </Reveal>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <Reveal>
            <div className="border border-slate-200 bg-white p-8 flex flex-col gap-5 h-full transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer">
              <div className="relative w-full h-40 bg-slate-50 border p-4">
                <Image
                  src="/images/service-1.jpg"
                  alt="Individual Therapy"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-lg font-semibold text-slate-800">
                Individual Therapy
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                One-on-one sessions focused on emotional growth, self-awareness,
                and mental well-being.
              </p>
            </div>
          </Reveal>

          {/* Card 2 */}
          <Reveal>
            <div className="border border-slate-200 bg-white p-8 flex flex-col gap-5 h-full transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer">
              <div className="relative w-full h-40 bg-slate-50 border p-4">
                <Image
                  src="/images/service-2.jpg"
                  alt="Couples Counseling"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-lg font-semibold text-slate-800">
                Couples Counseling
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                Strengthen communication, rebuild trust, and deepen emotional
                connection.
              </p>
            </div>
          </Reveal>

          {/* Card 3 */}
          <Reveal>
            <div className="border border-slate-200 bg-white p-8 flex flex-col gap-5 h-full transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer">
              <div className="relative w-full h-40 bg-slate-50 border p-4">
                <Image
                  src="/images/service-3.jpg"
                  alt="Stress & Anxiety Support"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-lg font-semibold text-slate-800">
                Stress & Anxiety Support
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                Practical tools and therapeutic guidance to manage stress and
                anxiety effectively.
              </p>
            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}
