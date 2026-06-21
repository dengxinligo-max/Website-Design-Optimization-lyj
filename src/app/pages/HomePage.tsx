import { useEffect, useMemo, useRef } from "react";
import { useLocation } from "react-router";
import { NavBar } from "../components/NavBar";
import { HeroSection } from "../components/HeroSection";
import { HomeSectionIndicator } from "../components/HomeSectionIndicator";
import { IntroSection } from "../components/IntroSection";
import { WorksSection } from "../components/WorksSection";
import { ContactSection } from "../components/ContactSection";

export function HomePage() {
  const location = useLocation();
  const snapLockRef = useRef(false);
  const sectionIds = useMemo(() => ["hero", "intro", "works", "contact"], []);

  useEffect(() => {
    const hash = location.hash.replace("#", "");
    const targetId = hash || "hero";
    const target = document.getElementById(targetId);

    if (!target) {
      return;
    }

    const timeout = window.setTimeout(() => {
      target.scrollIntoView({ behavior: hash ? "smooth" : "auto", block: "start" });
    }, 40);

    return () => window.clearTimeout(timeout);
  }, [location.hash]);

  useEffect(() => {
    const getCurrentSectionIndex = () => {
      let currentIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      sectionIds.forEach((id, index) => {
        const section = document.getElementById(id);
        if (!section) {
          return;
        }

        const distance = Math.abs(section.getBoundingClientRect().top);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          currentIndex = index;
        }
      });

      return currentIndex;
    };

    const handleWheel = (event: WheelEvent) => {
      if (window.innerWidth < 960 || snapLockRef.current || Math.abs(event.deltaY) < 24) {
        return;
      }

      const currentIndex = getCurrentSectionIndex();
      const direction = event.deltaY > 0 ? 1 : -1;
      const nextIndex = currentIndex + direction;

      if (nextIndex < 0 || nextIndex >= sectionIds.length) {
        return;
      }

      const nextSection = document.getElementById(sectionIds[nextIndex]);
      if (!nextSection) {
        return;
      }

      event.preventDefault();
      snapLockRef.current = true;
      nextSection.scrollIntoView({ behavior: "smooth", block: "start" });

      window.setTimeout(() => {
        snapLockRef.current = false;
      }, 850);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [sectionIds]);

  return (
    <div className="home-page relative bg-white">
      <NavBar />
      <HomeSectionIndicator />
      <HeroSection />
      <IntroSection />
      <WorksSection />
      <ContactSection />
    </div>
  );
}
