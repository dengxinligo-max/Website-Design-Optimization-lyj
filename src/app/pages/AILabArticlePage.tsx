import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { motion } from "motion/react";
import { MarkdownContent } from "../components/MarkdownContent";
import { getAiLabArticleBySlug } from "../data/siteContent";

export function AILabArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getAiLabArticleBySlug(slug);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(Boolean(article));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  useEffect(() => {
    if (!article) {
      return;
    }

    let active = true;
    setLoading(true);

    fetch(encodeURI(article.markdownPath))
      .then((response) => response.text())
      .then((text) => {
        if (active) {
          setContent(text);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-screen bg-white px-8 py-24 md:px-14">
        <div className="mx-auto max-w-[960px]">
          <Link
            to="/ai-lab"
            className="inline-flex items-center gap-2"
            style={{ color: "#326bfb", textDecoration: "none", fontSize: 14 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            返回 AI 实验室
          </Link>
          <h1 style={{ marginTop: 24, fontSize: 36, color: "#111827" }}>文章不存在</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', 'Noto Sans SC', sans-serif" }}>
      <section
        className="relative overflow-hidden px-8 pb-14 pt-14 md:px-14"
        style={{ background: "linear-gradient(135deg, #f8fbff 0%, #eef4fc 100%)" }}
      >
        <div
          className="absolute rounded-full"
          style={{
            left: 120,
            top: 68,
            width: 168,
            height: 168,
            background: "radial-gradient(circle, rgba(215,228,253,0.46) 0%, rgba(240,244,251,0.2) 100%)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            right: 160,
            top: 46,
            width: 96,
            height: 96,
            background: "radial-gradient(circle, rgba(215,228,253,0.28) 0%, rgba(240,244,251,0.06) 100%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative mx-auto max-w-[960px]"
        >
          <Link
            to="/ai-lab"
            className="mb-8 inline-flex items-center gap-2"
            style={{ color: "#326bfb", textDecoration: "none", fontSize: 14 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            返回 AI 实验室
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span
              className="rounded-full px-3 py-1"
              style={{
                background: "rgba(50,107,251,0.08)",
                color: "#326bfb",
                fontSize: 13,
                border: "1px solid rgba(50,107,251,0.14)",
              }}
            >
              {article.category}
            </span>
            <span style={{ color: "#9ca3af", fontSize: 14 }}>{article.date}</span>
            <span style={{ color: "#d1d5db", fontSize: 14 }}>·</span>
            <span style={{ color: "#9ca3af", fontSize: 14 }}>{article.readTime}</span>
          </div>

          <h1
            style={{
              margin: 0,
              color: "#111827",
              fontSize: "clamp(34px, 5vw, 56px)",
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              fontWeight: 600,
              maxWidth: 860,
            }}
          >
            {article.title}
          </h1>

          <p
            style={{
              marginTop: 18,
              marginBottom: 0,
              maxWidth: 760,
              color: "#6b7280",
              fontSize: 18,
              lineHeight: 1.9,
              fontWeight: 300,
            }}
          >
            {article.description}
          </p>
        </motion.div>
      </section>

      <section className="px-8 py-16 md:px-14 md:py-20">
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="mx-auto max-w-[980px]"
        >
          {loading ? (
            <p style={{ color: "#9ca3af", fontSize: 16 }}>文章加载中...</p>
          ) : (
            <>
              <MarkdownContent markdown={content} />
              <p
                style={{
                  marginTop: 44,
                  color: "#9ca3af",
                  fontSize: 16,
                  letterSpacing: "0.06em",
                  textAlign: "center",
                }}
              >
                —— End ——
              </p>
            </>
          )}
        </motion.article>
      </section>
    </div>
  );
}
