import { Linkedin, Twitter, Github } from "lucide-react";
import womenavtar from "../assets/Lady-Avtar.jpg";

import manavtar from "../assets/man.png";

const team = [
  { name: "Malaika Aziz", role: "Founder & CEO", img: womenavtar },
  { name: "John Smith", role: "Senior Developer", img: manavtar },
  { name: "Sarah Khan", role: "UI/UX Designer", img: womenavtar },
  { name: "Ali Raza", role: "Project Manager", img: manavtar },
];

export default function Team() {
  return (
    <section id="team" className="relative py-24 md:py-32  overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 blur-[140px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wide text-black-600">
            MEET OUR TEAM
          </h2>
          <div className="w-16 h-[2px] bg-blue-600 mx-auto my-3"></div>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto text-center">
            Our talented professionals are committed to delivering excellence,
            innovation, and measurable success in every project we undertake.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {team.map((member, index) => (
            <div
              key={index}
              className="group relative bg-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
                />

                {/* Social Icons Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center gap-4">
                  <Linkedin
                    className="text-white hover:text-primary cursor-pointer"
                    size={20}
                  />
                  <Twitter
                    className="text-white hover:text-primary cursor-pointer"
                    size={20}
                  />
                  <Github
                    className="text-white hover:text-primary cursor-pointer"
                    size={20}
                  />
                </div>
              </div>

              {/* Info */}
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{member.role}</p>
              </div>

              {/* Accent Line */}
              <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-primary transition-all duration-500 group-hover:w-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
