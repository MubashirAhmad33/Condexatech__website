import { Code, Palette, Film, ShieldCheck } from "lucide-react";

const services = [
  {
    title: "WEB DEVELOPMENT",
    desc: "Enterprise-grade, high-performance websites engineered for scalability and seamless user experience.",
    icon: Code,
  },
  {
    title: "APP DEVELOPMENT",
    desc: "Custom mobile and desktop applications built with modern technologies for seamless performance.",
    icon: Code,
  },
  {
    title: "UI/UX DESIGN",
    desc: "User-centered design solutions that enhance usability and create engaging digital experiences.",
    icon: Palette,
  },
  {
    title: "GRAPHIC DESIGN",
    desc: "Strategic branding and visually compelling designs that communicate your identity clearly.",
    icon: Palette,
  },
  {
    title: "ANIMATION",
    desc: "High-quality 2D and 3D animations crafted to enhance storytelling and engagement.",
    icon: Film,
  },
  {
    title: "TECHNICAL SUPPORT",
    desc: "Reliable infrastructure management ensuring operational continuity and security.",
    icon: ShieldCheck,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeUp">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wide text-black">
            OUR SERVICES INCLUDE
          </h2>

          <div className="w-16 h-[2px] bg-blue-600 mx-auto my-3"></div>

          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            I offer professional services to help bring ideas to life through
            modern, responsive, and high-performing digital solutions tailored
            to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="group bg-gray-100 rounded-lg p-10 text-center border border-gray-200 
                transition-all duration-500 ease-out
                hover:shadow-xl hover:-translate-y-2 hover:bg-white"
              >
                {/* Icon */}
                <div className="flex justify-center mb-6 text-black transition-transform duration-500 group-hover:scale-110">
                  <Icon size={40} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold tracking-wide text-black mb-4 transition-colors duration-300 group-hover:text-blue-600">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700 leading-relaxed text-base transition-opacity duration-300 group-hover:opacity-90">
                  {service.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
