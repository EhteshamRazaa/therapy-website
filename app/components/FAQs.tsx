import Reveal from "./Reveal";

export default function FAQs() {
  const faqs = [
    "Do you offer online therapy sessions?",
    "How long is each session?",
    "Is therapy confidential?",
  ];

  return (
    <section id="faqs" className="py-24 md:py-32 border-b bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">

        <Reveal>
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-emerald-600">
              FAQs
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-800">
              Common Questions
            </h2>
          </div>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((q) => (
            <Reveal key={q}>
              <details className="group border border-slate-200 bg-slate-50 p-6">
                <summary className="cursor-pointer font-medium text-slate-800">
                  {q}
                </summary>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  Yes, all sessions are conducted in a secure and confidential
                  environment.
                </p>
              </details>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
