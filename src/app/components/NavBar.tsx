import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{ height: 72 }}
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div
        className="absolute inset-0 transition-all duration-300"
        style={{
          backdropFilter: scrolled ? "blur(12px)" : "blur(4px)",
          backgroundColor: scrolled
            ? "rgba(255,255,255,0.44)"
            : "rgba(255,255,255,0.025)",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "none",
        }}
      />
      <div className="home-content-container relative z-10 flex h-full items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-0 select-none"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: 22 }}
        >
          <span style={{ color: "#0f172a" }}>YUJIA</span>
          <span style={{ color: "#3062ff" }}>.</span>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            to="/ai-lab"
            className="transition-colors duration-200 hover:text-[#3062ff]"
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 500,
              fontSize: 16,
              color: "#0f172a",
              letterSpacing: "0.02em",
            }}
          >
            AI实验室
          </Link>
          <button
            onClick={scrollToContact}
            className="transition-colors duration-200 hover:text-[#3062ff]"
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 500,
              fontSize: 16,
              color: "#0f172a",
              letterSpacing: "0.02em",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            聊一聊
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
