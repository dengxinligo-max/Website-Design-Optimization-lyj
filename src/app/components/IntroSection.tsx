import { motion } from "motion/react";
import imgIntroBg from "figma:asset/59f3758abf2ccbe8ecc96186c42411e43bc4dc09.png";

const StarIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" fill="none">
    <path
      d="M15 0.625L19.5744 10.4256L29.375 15L19.5744 19.5744L15 29.375L10.4256 19.5744L0.625 15L10.4256 10.4256L15 0.625Z"
      fill="#3062FF"
    />
  </svg>
);

export function IntroSection() {
  const scrollToWorks = () => {
    const el = document.getElementById("works");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="intro"
      className="home-section"
      style={{ scrollMarginTop: 72 }}
    >
      <div
        className="home-section-bg"
        style={{
          backgroundImage: `url(${imgIntroBg})`,
          backgroundPosition: "center center",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="home-content-container home-stage"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.42, ease: "easeOut" }}
          className="absolute"
          style={{ left: 752, top: 186, zIndex: 2 }}
        >
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 25,
              lineHeight: "40px",
              color: "#111827",
              margin: 0,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ display: "block", fontWeight: 500 }}>以用户洞察</span>
            <span style={{ display: "block" }}>理解真实需求</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.42, delay: 0.08, ease: "easeOut" }}
          className="absolute"
          style={{ left: 752, top: 330, zIndex: 2 }}
        >
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 25,
              lineHeight: "40px",
              color: "#111827",
              margin: 0,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ display: "block", fontWeight: 500 }}>用成长性体验设计思维</span>
            <span style={{ display: "block" }}>驱动产品创新</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.42, delay: 0.16, ease: "easeOut" }}
          className="absolute"
          style={{ left: 752, top: 474, zIndex: 2 }}
        >
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 25,
              lineHeight: "40px",
              color: "#111827",
              margin: 0,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ display: "block", fontWeight: 500 }}>借 AI 拓展设计能力边界</span>
            <span style={{ display: "block" }}>实现创意落地</span>
          </p>
        </motion.div>

        <div className="absolute pointer-events-none" style={{ left: 736, top: 270, zIndex: 0 }}>
          <div
            className="rounded-full"
            style={{
              width: 59,
              height: 59,
              background: "linear-gradient(135deg, rgba(179,205,252,0.36), rgba(224,232,250,0.32))",
              border: "1px solid rgba(255,255,255,0.65)",
            }}
          />
        </div>
        <div className="absolute" style={{ left: 1008, top: 316 }}>
          <StarIcon />
        </div>
        <div className="absolute pointer-events-none" style={{ left: 950, top: 570, zIndex: 0 }}>
          <div
            className="rounded-full"
            style={{
              width: 70,
              height: 70,
              background: "linear-gradient(135deg, rgba(215,228,253,0.3), rgba(240,244,251,0.24))",
              border: "1px solid rgba(255,255,255,0.55)",
            }}
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
          className="absolute"
          style={{
            left: 627,
            top: 648,
            fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
            fontWeight: 300,
            fontSize: 16,
            lineHeight: "40px",
            color: "#111827",
            margin: 0,
            whiteSpace: "nowrap",
          }}
        >
          9年设计经验｜曾服务于贝壳、汽车之家、京东、易车
        </motion.p>

        <motion.button
          type="button"
          onClick={scrollToWorks}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
          className="group absolute flex cursor-pointer items-center gap-3 rounded-full border-0"
          style={{
            left: "50%",
            bottom: 10,
            transform: "translateX(-50%)",
            height: 72,
            padding: "0 37px",
            background: "rgba(255,255,255,0.26)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 10px 28px rgba(15,23,42,0.06)",
          }}
        >
          <span
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 30,
              lineHeight: "50px",
              color: "#111827",
              whiteSpace: "nowrap",
            }}
          >
            作品展示
          </span>
          <div className="transition-transform duration-200 group-hover:translate-y-0.5">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path
                d="M11 2C11.552 2 12 2.448 12 3V14.086L15.293 10.793C15.683 10.402 16.317 10.402 16.707 10.793C17.098 11.183 17.098 11.817 16.707 12.207L11.707 17.207C11.317 17.598 10.683 17.598 10.293 17.207L5.293 12.207C4.902 11.817 4.902 11.183 5.293 10.793C5.683 10.402 6.317 10.402 6.707 10.793L10 14.086V3C10 2.448 10.448 2 11 2Z"
                fill="#111827"
              />
            </svg>
          </div>
        </motion.button>
      </motion.div>
    </section>
  );
}
