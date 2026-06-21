import { useEffect, useState } from "react";
import { motion } from "motion/react";

const sections = [
  { id: "hero", label: "首页" },
  { id: "intro", label: "理念" },
  { id: "works", label: "作品" },
  { id: "contact", label: "联系" },
];

export function HomeSectionIndicator() {
  const [activeSection, setActiveSection] = useState(sections[0].id);

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      const focusLine = window.innerHeight * 0.38;
      let nextActive = sections[0].id;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (!element) {
          continue;
        }

        const rect = element.getBoundingClientRect();
        if (rect.top <= focusLine) {
          nextActive = section.id;
        }
      }

      setActiveSection(nextActive);
      ticking = false;
    };

    const handleScroll = () => {
      if (ticking) {
        return;
      }

      ticking = true;
      window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="fixed z-40 flex flex-col items-center"
      style={{
        right: 40,
        top: "50%",
        transform: "translateY(-50%)",
      }}
      aria-label="页面分区导航"
    >
      {sections.map((section, index) => {
        const isActive = activeSection === section.id;

        return (
          <div
            key={section.id}
            className="flex flex-col items-center"
          >
            <motion.button
              type="button"
              aria-label={`跳转到${section.label}`}
              aria-current={isActive ? "true" : "false"}
              onClick={() => scrollToSection(section.id)}
              whileHover={{ scale: 1.1, opacity: 1 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="cursor-pointer rounded-full border-0 p-0"
              style={{
                width: isActive ? 14 : 12,
                height: isActive ? 14 : 12,
                background: isActive ? "#3062ff" : "rgba(216, 222, 230, 0.95)",
                boxShadow: isActive
                  ? "0 0 0 6px rgba(48,98,255,0.12)"
                  : "0 0 0 1px rgba(255,255,255,0.65)",
                opacity: isActive ? 1 : 0.78,
              }}
            />
            {index < sections.length - 1 ? (
              <div
                aria-hidden="true"
                style={{
                  width: 1,
                  height: 22,
                  marginTop: 10,
                  marginBottom: 10,
                  background: "rgba(201, 210, 222, 0.8)",
                }}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
