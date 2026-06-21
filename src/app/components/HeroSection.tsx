import { motion } from "motion/react";
import imgHeroBg from "figma:asset/415be760fa2457ce137c77415aa3118115b1ba39.png";

const StarIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
    <path
      d="M15 0.625L19.5744 10.4256L29.375 15L19.5744 19.5744L15 29.375L10.4256 19.5744L0.625 15L10.4256 10.4256L15 0.625Z"
      fill="#3062FF"
    />
  </svg>
);

export function HeroSection() {
  const scrollToIntro = () => {
    const el = document.getElementById("intro");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="home-section"
      style={{ scrollMarginTop: 72 }}
    >
      <div
        className="home-section-bg"
        style={{
          backgroundImage: `url(${imgHeroBg})`,
          backgroundPosition: "center center",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(247,248,250,0.88) 0%, rgba(247,248,250,0.72) 26%, rgba(247,248,250,0.18) 46%, rgba(247,248,250,0) 60%)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          left: 32,
          top: 62,
          width: 136,
          height: 136,
          background: "radial-gradient(circle, rgba(215,228,253,0.55) 0%, rgba(240,244,251,0.35) 100%)",
          opacity: 0.78,
        }}
      />

      <div className="home-content-container home-stage">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="absolute"
          style={{ left: 113, top: 164 }}
        >
          <h1
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: 60,
              lineHeight: "70px",
              letterSpacing: "-0.03em",
              color: "#0f172a",
              margin: 0,
            }}
          >
            <span style={{ color: "#326bfb", display: "block", fontWeight: 700 }}>YUJIA&apos;s</span>
            <span style={{ display: "block" }}>Design Studio</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease: "easeOut" }}
          className="absolute"
          style={{ left: 113, top: 357 }}
        >
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 25,
              lineHeight: "46px",
              color: "#111827",
              margin: 0,
              whiteSpace: "nowrap",
            }}
          >
            Hi～我是雨佳
            <br />
            欢迎来到我的工作空间，
            <br />
            一起探索真实需求与未来体验
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.16, ease: "easeOut" }}
          className="absolute flex items-center gap-4"
          style={{ left: 113, top: 555 }}
        >
          <motion.button
            type="button"
            onClick={scrollToIntro}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="group flex cursor-pointer items-center gap-3 border-0 bg-transparent p-0"
          >
            <span
              style={{
                fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
                fontWeight: 400,
                fontSize: 30,
                lineHeight: "50px",
                color: "#3062ff",
                whiteSpace: "nowrap",
              }}
            >
              开始探索
            </span>
            <div
              className="flex items-center justify-center rounded-full transition-all duration-200 group-hover:shadow-[0_12px_26px_rgba(48,98,255,0.16)]"
              style={{
                width: 35,
                height: 35,
                background: "rgba(255,255,255,0.2)",
                border: "1px solid #3062FF",
                boxShadow: "0 8px 18px rgba(48,98,255,0.08)",
              }}
            >
              <div className="transition-transform duration-200 group-hover:translate-y-0.5">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M9 1C9.552 1 10 1.448 10 2V12.586L13.293 9.293C13.683 8.902 14.317 8.902 14.707 9.293C15.098 9.683 15.098 10.317 14.707 10.707L9.707 15.707C9.317 16.098 8.683 16.098 8.293 15.707L3.293 10.707C2.902 10.317 2.902 9.683 3.293 9.293C3.683 8.902 4.317 8.902 4.707 9.293L8 12.586V2C8 1.448 8.448 1 9 1Z"
                    fill="#3062FF"
                  />
                </svg>
              </div>
            </div>
          </motion.button>
        </motion.div>

        <div className="absolute" style={{ left: 528, top: 234 }}>
          <StarIcon />
        </div>
      </div>
    </section>
  );
}
