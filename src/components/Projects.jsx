import { Link as LinkIcon, Search } from "lucide-react";
import img1 from "/src/assets/torshor.PNG";
import img2 from "/src/assets/habibsons.PNG";
import img3 from "/src/assets/izharbuilder.PNG";
import img4 from "/src/assets/Exposepoint.PNG";

// JS function to truncate text

// Projects data with multiple links array
const projects = [
  {
    title: "Torshor | Fashion E-Commerce Platform",
    desc: "Torshor is a modern, responsive e-commerce platform designed for fashion enthusiasts. The platform offers a seamless shopping experience for men and women, featuring categories like clothing, accessories, luxury fragrances, and eyewear. With intuitive navigation, a clean UI, and quick access to featured products, Torshor combines style and functionality, empowering users to discover and shop the latest fashion trends effortlessly.",
    img: img1,
    links: [
      { type: "Search", url: "#", icon: Search },
      { type: "Visit", url: "https://torshor.com/", icon: LinkIcon },
    ],
  },
  {
    title: "HabibsonsTech | Premium Hardware & Electrical Solutions",
    desc: "HabibsonsTech is a trusted provider of high-quality hardware and electrical materials, offering a wide range of products including cables, pipes, tools, and accessories for construction and electrical projects. With our head office in Charsadda, KPK, and branch offices in Islamabad, we deliver durable solutions and exceptional service, empowering every project with reliability, innovation, and integrity.",
    img: img2,
    links: [
      { type: "Search", url: "#", icon: Search },
      { type: "Visit", url: "https://habibsonstech.com/", icon: LinkIcon },
    ],
  },
  {
    title: "Izhar Builders | Trusted Construction & Consultancy Experts",
    desc: "Izhar Builders, established in 2020 in Islamabad, is a reputable construction and consultancy firm specializing in residential and commercial projects. With a focus on precision, quality, and client satisfaction, our dedicated team ensures every vision is brought to life efficiently, on time, and within budget.",
    img: img3,
    links: [
      { type: "Search", url: "#", icon: Search },
      { type: "Visit", url: "https://www.izharbuilders.com/", icon: LinkIcon },
    ],
  },
  {
    title: "ExposePoint | Creative Digital Agency & Web Solutions",
    desc: "ExposePoint is a modern digital agency delivering innovative web solutions, creative design, and strategic brand experiences. Focused on performance, aesthetics, and client success, ExposePoint crafts tailored digital products that elevate businesses and engage audiences effectively.",
    img: img4,
    links: [
      { type: "Search", url: "#", icon: Search },
      { type: "Visit", url: "https://exposepoint.com/", icon: LinkIcon },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-wide text-gray-900">
            Featured Projects
          </h2>
          <div className="w-20 h-[3px] bg-blue-600 mx-auto my-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We design and develop high-performance digital experiences that
            combine creativity, strategy, and cutting-edge technology.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl group shadow-sm"
            >
              {/* Image */}
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 p-6 text-white translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="text-lg md:text-xl font-semibold mb-2 leading-snug break-words">
                  {/* {project.title.substring(0, 100)} */}
                  {project.title}
                </h3>
                <p className="text-sm md:text-base text-gray-200 mb-4 leading-relaxed">
                  {project.desc.substring(0, 50)}...
                </p>

                {/* Map all links dynamically */}
                <div className="flex gap-4">
                  {project.links.map((linkItem, idx) => {
                    const Icon = linkItem.icon;
                    return (
                      <a
                        key={idx}
                        href={linkItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer hover:text-blue-400 transition"
                        title={linkItem.type}
                      >
                        <Icon size={18} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
