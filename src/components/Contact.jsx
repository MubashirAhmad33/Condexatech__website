import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
    >
      {/* Background Blur Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            Let’s Build Something Great
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Have a project in mind? Reach out and let’s turn your vision into
            reality.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Left: Info Card */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-gray-900">
                Contact Information
              </h3>

              <div className="space-y-6 text-gray-700">
                <div className="flex items-start gap-4">
                  <Mail className="text-blue-600 w-5 h-5 mt-1" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm">condexatech@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-blue-600 w-5 h-5 mt-1" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-sm">03195661010</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="text-blue-600 w-5 h-5 mt-1" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-sm leading-relaxed">
                      5B Flat, 13 AGPR Colony Block, G-9/2 Markaz, Islamabad,
                      44000
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Small Footer */}
            <p className="mt-10 text-sm text-gray-500">
              We typically respond within 24 hours.
            </p>
          </div>

          {/* Right: Form Card */}
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-gray-200">
            <form className="space-y-6">
              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  placeholder=" "
                  className="peer w-full p-4 rounded-xl bg-white border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition"
                />
                <label
                  className="absolute left-4 top-4 text-gray-400 text-sm transition-all 
                  peer-placeholder-shown:top-4 
                  peer-placeholder-shown:text-gray-400 
                  peer-placeholder-shown:text-base 
                  peer-focus:-top-2 
                  peer-focus:text-blue-600 
                  peer-focus:text-sm 
                  bg-white px-1"
                >
                  Your Name
                </label>
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  placeholder=" "
                  className="peer w-full p-4 rounded-xl bg-white border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition"
                />
                <label
                  className="absolute left-4 top-4 text-gray-400 text-sm transition-all 
                  peer-placeholder-shown:top-4 
                  peer-placeholder-shown:text-gray-400 
                  peer-placeholder-shown:text-base 
                  peer-focus:-top-2 
                  peer-focus:text-blue-600 
                  peer-focus:text-sm 
                  bg-white px-1"
                >
                  Your Email
                </label>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  rows={5}
                  placeholder=" "
                  className="peer w-full p-4 rounded-xl bg-white border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition resize-none"
                ></textarea>
                <label
                  className="absolute left-4 top-4 text-gray-400 text-sm transition-all 
                  peer-placeholder-shown:top-4 
                  peer-placeholder-shown:text-gray-400 
                  peer-placeholder-shown:text-base 
                  peer-focus:-top-2 
                  peer-focus:text-blue-600 
                  peer-focus:text-sm 
                  bg-white px-1"
                >
                  Your Message
                </label>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition duration-300 shadow-md"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
