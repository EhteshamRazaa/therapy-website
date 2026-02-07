export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">

        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">

          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-white">
              Dr. Maya Reynolds
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              A safe, supportive space for healing, growth, and emotional
              well-being through compassionate therapy.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4 text-sm">
            <p className="font-medium text-white tracking-wide">
              Explore
            </p>
            <a href="#about" className="block hover:text-white transition">
              About
            </a>
            <a href="#services" className="block hover:text-white transition">
              Services
            </a>
            <a href="#why" className="block hover:text-white transition">
              Why Choose Me
            </a>
            <a href="#faqs" className="block hover:text-white transition">
              FAQs
            </a>
            <a href="#office" className="block hover:text-white transition">
              Our Office
            </a>
          </div>

          {/* Contact */}
          <div className="space-y-4 text-sm">
            <p className="font-medium text-white tracking-wide">
              Contact
            </p>
            <p>Email: hello@therapy.com</p>
            <p>Phone: +91 90000 00000</p>
            <p>New Delhi, India</p>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Dr. Maya Reynolds.  
          All rights reserved.
        </div>

      </div>
    </footer>
  );
}
