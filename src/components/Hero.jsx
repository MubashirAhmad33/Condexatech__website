import heroTechBg from "../assets/hero-bg.jpg"; // Replace with your tech image
// import img4 from "/src/assets/";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen bg-black overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${heroTechBg})` }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative text-center text-white z-10">
        <h1 className="text-5xl font-bold ">CondexaTech</h1>
        {/* Subheading */}
        <p className="mt-4 sm:mt-6 text-white text-base sm:text-lg md:text-md leading-relaxed">
          Your vision, our innovation. Bringing technology and creativity
          together to transform your ideas into reality.
        </p>
        {/* Call-to-Action */}
        <a
          href="#services"
          className="inline-block mt-6 sm:mt-10 px-6 sm:px-10 py-3 sm:py-4 bg-primary text-white font-semibold rounded-xl shadow-2xl transform transition duration-300 hover:scale-105 hover:shadow-3xl"
        >
          Explore Our Services
        </a>
      </div>

      {/* 🔥 Wave SVG */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-24 md:h-32"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,224L60,218.7C120,213,240,203,360,192C480,181,600,171,720,176C840,181,960,203,1080,218.7C1200,235,1320,245,1380,250.7L1440,256V320H0Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}
