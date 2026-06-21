import { motion } from "motion/react";
import { useNavigate } from "react-router";
import imgWorksBg from "figma:asset/93870962b86600ab0c38e41cb2bd7d1223c7ad6c.png";
import imgProject01 from "figma:asset/6b9f2aa9e8ac61b290ad5d764d82ff7cd8d645dd.png";
import imgProject02 from "figma:asset/6d505b592e842f70379e53f4a3b247b18d39e7d9.png";
import imgProject03 from "figma:asset/a31b625a033398569aabbef12ecf65e613c58cf2.png";
import imgProject04 from "figma:asset/38feef545f559d1afa08cf0d277068ab58028c82.png";

const projects = [
  {
    id: "01",
    slug: "marketing-screen",
    number: "01.",
    title: "品质营销大屏",
    enTitle: "B2C MARKETING TOOL",
    tags: ["设计中的叙事化表达", "定性&效果验证"],
    image: imgProject01,
  },
  {
    id: "02",
    slug: "magic-cube",
    number: "02.",
    title: "魔方智能提案",
    enTitle: "AI DESIGN TOOL",
    tags: ["设计工具探索", "AI赋能解决方案"],
    image: imgProject02,
  },
  {
    id: "03",
    slug: "dream-car",
    number: "03.",
    title: `818 “梦想车”`,
    enTitle: "GROWTH CAMPAIGN",
    tags: ["C端增长活动策略", "游戏化运营体验"],
    image: imgProject03,
  },
  {
    id: "04",
    slug: "ai-practice",
    number: "04.",
    title: "AI共创实践",
    enTitle: "AI EXPLORATION",
    tags: ["AI角色设计思维", "Vibe Coding"],
    image: imgProject04,
  },
];

function ProjectCard({
  project,
  onClick,
  delay,
}: {
  project: (typeof projects)[0];
  onClick: () => void;
  delay: number;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.38, delay, ease: "easeOut" }}
      whileHover={{
        y: -6,
        boxShadow: "0 22px 40px rgba(48,98,255,0.18)",
        borderColor: "rgba(48,98,255,0.34)",
      }}
      className="group flex h-[462px] cursor-pointer flex-col rounded-[24px] border border-[rgba(255,255,255,0.72)] bg-transparent p-0 text-left"
      style={{
        background: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.24) 100%)",
        boxShadow: "0 4px 16px #edeff4",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="flex h-full flex-col px-[18px] pb-[20px] pt-[20px]">
        <p
          style={{
            fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
            fontWeight: 500,
            fontSize: 22,
            lineHeight: 1,
            color: "#3062ff",
            margin: 0,
            marginBottom: 12,
          }}
        >
          {project.number}
        </p>
        <h3
          style={{
            fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
            fontWeight: 500,
            fontSize: 29,
            lineHeight: "40px",
            color: "#111827",
            margin: 0,
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            fontSize: 18,
            lineHeight: "22px",
            letterSpacing: "0.02em",
            color: "#326bfb",
            margin: 0,
            marginBottom: 18,
          }}
        >
          {project.enTitle}
        </p>
        <div
          className="mb-[18px] overflow-hidden rounded-[10px]"
          style={{ height: 158, boxShadow: "inset 0 0 0 1px rgba(217,217,217,0.8)" }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
        <div className="flex flex-col gap-[2px]">
          {project.tags.map((tag) => (
            <p
              key={tag}
              style={{
                fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
                fontWeight: 300,
                fontSize: 17,
                lineHeight: "22px",
                color: "#434343",
                margin: 0,
              }}
            >
              <span style={{ color: "#326bfb" }}>· </span>
              <span>{tag}</span>
            </p>
          ))}
        </div>
        <div className="mt-auto flex justify-end">
          <div
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#3062ff] bg-[rgba(255,255,255,0.1)] transition-all duration-200 group-hover:translate-x-1 group-hover:bg-[#326bfb] group-hover:shadow-[0_10px_22px_rgba(48,98,255,0.26)]"
            style={{
              border: "1px solid #3062ff",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 30 30" fill="none">
              <path
                d="M6 15C6 14.448 6.448 14 7 14H20.586L16.293 9.707C15.902 9.317 15.902 8.683 16.293 8.293C16.683 7.902 17.317 7.902 17.707 8.293L23.707 14.293C24.098 14.683 24.098 15.317 23.707 15.707L17.707 21.707C17.317 22.098 16.683 22.098 16.293 21.707C15.902 21.317 15.902 20.683 16.293 20.293L20.586 16H7C6.448 16 6 15.552 6 15Z"
                className="fill-[#3062ff] transition-colors duration-200 group-hover:fill-white"
              />
            </svg>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export function WorksSection() {
  const navigate = useNavigate();

  return (
    <section
      id="works"
      className="home-section"
      style={{ scrollMarginTop: 72 }}
    >
      <div
        className="home-section-bg"
        style={{
          backgroundImage: `url(${imgWorksBg})`,
          backgroundPosition: "center center",
        }}
      />

      <div
        className="absolute left-[240px] top-[1685px] hidden size-[73px] rounded-full lg:block"
        aria-hidden="true"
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
          transition={{ duration: 0.38, ease: "easeOut" }}
          className="absolute"
          style={{ left: "min(314px, 21vw)", top: 91 }}
        >
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 30,
              lineHeight: "46px",
              color: "#111827",
              margin: 0,
            }}
          >
            欢迎来到我的作品展厅
          </p>
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 22,
              lineHeight: "42px",
              color: "#326bfb",
              margin: 0,
            }}
          >
            用设计回应真实需求，在实践与探索中持续进化。
          </p>
        </motion.div>

        <div
          className="works-grid absolute grid gap-4"
          style={{
            left: "min(360px, 24vw)",
            right: 0,
            top: 218,
          }}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={index * 0.06}
              onClick={() => navigate(`/case/${project.slug}`)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
