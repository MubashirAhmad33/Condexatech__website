import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function FloatingButtons() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Show Back to Top button after scrolling down 300px
  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* WhatsApp Floating Button */}

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 bg-blue-600 w-14 h-14 flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition z-50"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-6 h-6 text-white" />
        </button>
      )}
    </>
  );
}
