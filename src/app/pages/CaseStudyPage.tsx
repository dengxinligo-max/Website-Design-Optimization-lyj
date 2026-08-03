import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { motion } from "motion/react";
import { getCaseStudyBySlug } from "../data/siteContent";

export function CaseStudyPage() {
  const { id } = useParams<{ id: string }>();
  const data = getCaseStudyBySlug(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [id]);

  if (!data) {
    return (
      <div className="min-h-screen bg-white px-8 py-24 md:px-14">
        <div className="mx-auto max-w-[1080px]">
          <Link
            to="/#works"
            className="inline-flex items-center gap-2"
            style={{ textDecoration: "none", color: "#326bfb", fontSize: 14 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            返回作品展厅
          </Link>
          <h1 style={{ marginTop: 24, fontSize: 36, color: "#111827" }}>项目不存在</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', 'Noto Sans SC', sans-serif" }}>
      <section
        className="relative overflow-hidden px-8 pb-16 pt-14 md:px-14 md:pb-20"
        style={{ background: "linear-gradient(135deg, #f8fbff 0%, #eef4fc 100%)" }}
      >
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            left: 92,
            top: 54,
            width: 174,
            height: 174,
            background: "radial-gradient(circle, rgba(215,228,253,0.48) 0%, rgba(240,244,251,0.18) 100%)",
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            right: 148,
            top: 48,
            width: 112,
            height: 112,
            background: "radial-gradient(circle, rgba(215,228,253,0.3) 0%, rgba(240,244,251,0.08) 100%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto max-w-[1440px]"
        >
          <Link
            to="/#works"
            className="mb-8 flex items-center gap-2"
            style={{ textDecoration: "none", color: "#326bfb", fontSize: 14 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>返回作品展厅</span>
          </Link>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              fontSize: 14,
              color: "#326bfb",
              letterSpacing: "0.08em",
              marginBottom: 12,
            }}
          >
            {data.index} / {data.enTitle}
          </p>

          <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(540px,780px)] md:gap-14">
            <div className="pt-3">
              <h1
                style={{
                  fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
                  fontWeight: 500,
                  fontSize: "clamp(34px, 5vw, 64px)",
                  color: "#0f172a",
                  lineHeight: 1.12,
                  margin: "0 0 20px",
                  letterSpacing: "-0.03em",
                }}
              >
                {data.title}
              </h1>

              <p
                style={{
                  maxWidth: 520,
                  fontSize: 17,
                  lineHeight: 1.9,
                  color: "#4b5563",
                  fontWeight: 300,
                  margin: "0 0 24px",
                }}
              >
                {data.description}
              </p>

              <div className="flex flex-col gap-3">
                {data.heroPoints.map((point) => (
                  <p
                    key={point}
                    style={{
                      margin: 0,
                      fontSize: 18,
                      lineHeight: 1.8,
                      color: "#111827",
                      fontWeight: 300,
                    }}
                  >
                    <span style={{ color: "#326bfb" }}>· </span>
                    {point}
                  </p>
                ))}
              </div>
            </div>

            <div
              className="overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.72)] bg-white"
              style={{ boxShadow: "0 22px 50px rgba(15,23,42,0.08)" }}
            >
              <img
                src={encodeURI(data.heroImage ?? data.images[0])}
                alt={data.title}
                className="block w-full"
                style={{ height: "auto" }}
              />
            </div>
          </div>
        </motion.div>
      </section>

      <section className="px-8 py-14 md:px-14 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-8 md:gap-10">
            {data.images.slice(1).map((image, imageIndex) => (
              <motion.div
                key={image}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: imageIndex * 0.03, ease: "easeOut" }}
                className="overflow-hidden rounded-[28px] border border-[rgba(15,23,42,0.06)] bg-white"
                style={{ boxShadow: "0 16px 38px rgba(15,23,42,0.06)" }}
              >
                <img
                  src={encodeURI(image)}
                  alt={`${data.title} ${imageIndex + 2}`}
                  className="block w-full"
                  loading="lazy"
                  style={{ height: "auto" }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div
        className="flex items-center justify-between border-t px-8 py-10 md:px-14"
        style={{ borderColor: "rgba(0,0,0,0.06)" }}
      >
        <Link
          to="/#works"
          className="flex items-center gap-2"
          style={{ textDecoration: "none", color: "#326bfb", fontFamily: "'Inter', sans-serif", fontSize: 14 }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          返回作品展厅
        </Link>
      </div>
    </div>
  );
}
