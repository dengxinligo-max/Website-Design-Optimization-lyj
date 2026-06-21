import { useEffect } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { aiLabArticles } from "../data/siteContent";

export function AILabPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', 'Noto Sans SC', sans-serif" }}>
      <section
        className="relative overflow-hidden px-8 pb-16 pt-14 md:px-14"
        style={{ background: "linear-gradient(135deg, #f6fbfe 0%, #edf3fb 100%)" }}
      >
        <div
          className="absolute top-8 right-32 rounded-full pointer-events-none"
          style={{
            width: 202,
            height: 202,
            background: "radial-gradient(circle, rgba(215,228,253,0.6), rgba(240,244,251,0.6))",
            opacity: 0.6,
          }}
        />
        <div
          className="absolute -bottom-10 left-16 rounded-full pointer-events-none"
          style={{
            width: 140,
            height: 140,
            background: "radial-gradient(circle, rgba(215,228,253,0.5), rgba(240,244,251,0.5))",
            opacity: 0.5,
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-[1440px]"
        >
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2"
            style={{ textDecoration: "none", color: "#326bfb", fontSize: 14 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>返回首页</span>
          </Link>

          <div className="mb-4 flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 30 30" fill="none">
              <path
                d="M15 0.625L19.5744 10.4256L29.375 15L19.5744 19.5744L15 29.375L10.4256 19.5744L0.625 15L10.4256 10.4256L15 0.625Z"
                fill="#3062FF"
              />
            </svg>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                fontSize: 13,
                color: "#326bfb",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              AI Laboratory
            </p>
          </div>

          <h1
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'Inter', sans-serif",
              fontWeight: 500,
              fontSize: "clamp(36px, 5vw, 60px)",
              color: "#0f172a",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              margin: 0,
              marginBottom: 16,
            }}
          >
            AI 实验室
          </h1>
          <p
            style={{
              fontFamily: "'Noto Sans SC', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(15px, 1.6vw, 20px)",
              color: "#6b7280",
              lineHeight: 1.75,
              maxWidth: 540,
              margin: 0,
            }}
          >
            记录我与 AI 共创、探索和写作的过程。
          </p>
        </motion.div>
      </section>

      <section className="px-8 py-10 md:px-14 md:py-12">
        <div className="mx-auto max-w-[1440px]">
          {aiLabArticles.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: "easeOut" }}
            >
              <Link
                to={`/ai-lab/${post.slug}`}
                className="group relative block overflow-hidden"
                style={{
                  textDecoration: "none",
                  borderTop: index === 0 ? "1px solid rgba(15,23,42,0.08)" : "none",
                  borderBottom: "1px solid rgba(15,23,42,0.08)",
                  transition: "background-color 0.2s ease",
                  cursor: "pointer",
                }}
              >
                <div
                  className="absolute bottom-0 left-0 top-0 w-[2px] origin-center scale-y-0 bg-[#326bfb] transition-transform duration-200 group-hover:scale-y-100"
                  aria-hidden="true"
                />
                <div
                  className="transition-colors duration-200 group-hover:bg-[rgba(15,23,42,0.03)]"
                  style={{ padding: "28px 22px 28px 28px" }}
                >
                  <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1.35fr)_180px_92px_30px]">
                    <div>
                      <h3
                        className="transition-colors duration-200 group-hover:text-[#326bfb]"
                        style={{
                          fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
                          fontWeight: 500,
                          fontSize: "clamp(24px, 2vw, 32px)",
                          color: "#111827",
                          lineHeight: 1.4,
                          margin: 0,
                        }}
                      >
                        {post.title}
                      </h3>
                      <p
                        style={{
                          margin: "12px 0 0",
                          fontSize: 17,
                          lineHeight: 1.85,
                          color: "#6b7280",
                          fontWeight: 300,
                          maxWidth: 760,
                        }}
                      >
                        {post.description}
                      </p>
                    </div>

                    <div className="flex justify-start md:justify-center">
                      <span
                        className="rounded-full px-3 py-1"
                        style={{
                          border: "1px solid rgba(50,107,251,0.14)",
                          background: "rgba(50,107,251,0.06)",
                          color: "#326bfb",
                          fontSize: 13,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {post.category}
                      </span>
                    </div>

                    <div
                      style={{
                        color: "#9ca3af",
                        fontSize: 14,
                        paddingTop: 6,
                        textAlign: "right",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {post.date}
                    </div>

                    <div className="flex justify-end pt-[2px]">
                      <svg
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#326bfb"
                        strokeWidth="1.8"
                      >
                        <path d="M5 12H19M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="border-t px-8 py-10 text-center md:px-14" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <p
          style={{
            fontFamily: "'Noto Sans SC', 'PingFang SC', sans-serif",
            fontWeight: 300,
            fontSize: 13,
            color: "#9197a4",
            margin: 0,
          }}
        >
          AI Lab 不是作品集的一部分，而是我持续探索、思考与创作的记录。
        </p>
      </div>
    </div>
  );
}
