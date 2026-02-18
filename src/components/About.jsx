import { Check } from "lucide-react";
import aboutimage from "../assets/about-bg.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-gray-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* ===== TOP CENTER HEADING ===== */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wider text-gray-900">
            ABOUT US
          </h2>

          <div className="w-20 h-[3px] bg-gradient-to-r from-purple-600 to-indigo-500 mx-auto mt-5 rounded-full"></div>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
            CondexaTech delivers powerful digital experiences through
            innovation, creativity, and modern technology solutions tailored for
            business growth.
          </p>
        </div>

        {/* ===== MAIN GRID ===== */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ===== LEFT IMAGE SECTION ===== */}
          <div className="relative group">
            {/* Background Accent Shape */}
            <div className="absolute -top-6 -left-6 w-full h-full bg-gradient-to-br from-purple-600/20 to-indigo-500/20 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition duration-500"></div>

            {/* Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={aboutimage}
                alt="About CondexaTech"
                className="w-full h-[350px] sm:h-[450px] md:h-[520px] object-cover transition duration-700 group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>

            {/* Floating Experience Card */}
            <div className="absolute -bottom-8 left-8 bg-white shadow-xl rounded-2xl px-6 py-5 hidden sm:block">
              <h3 className="text-3xl font-bold text-purple-600">5+</h3>
              <p className="text-sm text-gray-600 mt-1">Years of Excellence</p>
            </div>
          </div>

          {/* ===== RIGHT CONTENT ===== */}
          <div className="space-y-10">
            {/* Mission Box */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We empower businesses with innovative, scalable, and
                high-performance digital solutions. Our mission is to blend
                creativity and technology to deliver impactful experiences.
              </p>
            </div>

            {/* Why Choose Us */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-gray-900">
                Why Choose Us?
              </h3>

              <ul className="space-y-5">
                {[
                  "Expert & passionate team",
                  "Customer-first approach",
                  "Modern and innovative designs",
                  "On-time & reliable delivery",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="bg-purple-600/10 p-2 rounded-lg">
                      <Check className="text-purple-600 w-5 h-5" />
                    </div>
                    <span className="text-gray-700 text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
