import Reveal from "./Reveal";

export default function WhyChooseMe() {
  return (
    <section
      id="why"
      className="py-24 md:py-32 border-b bg-emerald-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">

        {/* Header */}
        <Reveal>
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.2em] text-emerald-700">
              Why Choose Me
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-800">
              Care You Can Trust
            </h2>
            <p className="text-base text-slate-600">
              A compassionate approach built on experience, ethics, and empathy.
            </p>
          </div>
        </Reveal>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <Reveal>
            <div className="border border-emerald-200 bg-white p-8 space-y-4 h-full transition-transform duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer">
              <h3 className="text-lg font-semibold text-slate-800">
                Evidence-Based Therapy
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Techniques grounded in research to ensure meaningful and lasting
                results.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="border border-emerald-200 bg-white p-8 space-y-4 h-full transition-transform duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer">
              <h3 className="text-lg font-semibold text-slate-800">
                Safe & Confidential
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                A secure space where your privacy and comfort always come first.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="border border-emerald-200 bg-white p-8 space-y-4 h-full transition-transform duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer">
              <h3 className="text-lg font-semibold text-slate-800">
                Personalized Care
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Therapy plans tailored to your unique goals and emotional needs.
              </p>
            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}
