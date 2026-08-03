import { useState } from "react";
import { motion } from "motion/react";
import imgContactBg from "figma:asset/contact-background-final.png";

const PhoneIcon = () => (
  <svg width="52" height="52" viewBox="0 0 83 83" fill="none">
    <path d="M62.25 0H20.75C9.29 0 0 9.29 0 20.75V62.25C0 73.71 9.29 83 20.75 83H62.25C73.71 83 83 73.71 83 62.25V20.75C83 9.29 73.71 0 62.25 0Z" fill="#F7FAFF" />
    <path d="M25.86 16C28.94 16 30.3 16.31 31.72 18.22L38.07 26.73C39.3 28.39 39.24 30.67 37.88 32.22L34.06 36.59C37.26 42.88 42.44 48.06 48.79 51.27L53.17 47.44C54.71 46.09 56.99 46.03 58.66 47.26L67.17 53.61C69.08 55.03 69.57 57.68 68.28 59.65L64.39 65.63C63.1 67.61 60.76 68.59 58.47 68.1C36.9 63.85 17.16 44.12 13.1 22.6C12.66 20.32 13.71 18.13 15.99 17.54C19.82 16.56 21.96 16 25.86 16Z" fill="url(#paint0_linear_phone)" />
    <defs>
      <linearGradient id="paint0_linear_phone" x1="14.45" x2="67.48" y1="12.3" y2="69.02" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8DBBFF" />
        <stop offset="0.55" stopColor="#3E78FF" />
        <stop offset="1" stopColor="#0B55FF" />
      </linearGradient>
    </defs>
  </svg>
);

const WeChatIcon = () => (
  <svg width="52" height="52" viewBox="0 0 83 83" fill="none">
    <path d="M62.25 0H20.75C9.29 0 0 9.29 0 20.75V62.25C0 73.71 9.29 83 20.75 83H62.25C73.71 83 83 73.71 83 62.25V20.75C83 9.29 73.71 0 62.25 0Z" fill="#F7FAFF" />
    <path d="M37.3 20.5C49.76 20.5 59.86 29.77 59.86 41.2C59.86 47.09 57.16 52.4 52.79 56.17L54.49 63.2L47.45 59.45C44.34 60.51 40.87 60.97 37.3 60.97C24.84 60.97 14.74 51.7 14.74 40.27C14.74 28.84 24.84 20.5 37.3 20.5Z" fill="url(#paint0_linear_wechat)" />
    <path d="M54.65 18C64.51 18 72.5 25.25 72.5 34.2C72.5 43.14 64.51 50.4 54.65 50.4C52 50.4 49.49 49.9 47.25 49L40.9 52.7L42.4 46.95C39.77 44 38.2 40.28 38.2 36.13C38.2 27.19 46.19 18 54.65 18Z" fill="url(#paint1_linear_wechat)" />
    <circle cx="31.5" cy="39.5" r="2.8" fill="white" />
    <circle cx="41.6" cy="39.5" r="2.8" fill="white" />
    <circle cx="53.4" cy="33.8" r="2.4" fill="white" />
    <circle cx="62.2" cy="33.8" r="2.4" fill="white" />
    <defs>
      <linearGradient id="paint0_linear_wechat" x1="16" x2="58" y1="20" y2="60" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8DBBFF" />
        <stop offset="0.55" stopColor="#3E78FF" />
        <stop offset="1" stopColor="#0B55FF" />
      </linearGradient>
      <linearGradient id="paint1_linear_wechat" x1="40" x2="72" y1="18" y2="50" gradientUnits="userSpaceOnUse">
        <stop stopColor="#B3D4FF" />
        <stop offset="1" stopColor="#5B9BFF" />
      </linearGradient>
    </defs>
  </svg>
);

const EmailIcon = () => (
  <svg width="52" height="52" viewBox="0 0 83 83" fill="none">
    <path d="M62.25 0H20.75C9.29 0 0 9.29 0 20.75V62.25C0 73.71 9.29 83 20.75 83H62.25C73.71 83 83 73.71 83 62.25V20.75C83 9.29 73.71 0 62.25 0Z" fill="#F7FAFF" />
    <rect x="15" y="22" width="53" height="38" rx="6" fill="url(#paint0_linear_email)" />
    <path d="M18.8 27.6L39.49 43.06C40.66 43.96 42.34 43.96 43.51 43.06L64.2 27.6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.96" />
    <defs>
      <linearGradient id="paint0_linear_email" x1="13" x2="70" y1="14" y2="70" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8DBBFF" />
        <stop offset="0.55" stopColor="#3E78FF" />
        <stop offset="1" stopColor="#0B55FF" />
      </linearGradient>
    </defs>
  </svg>
);

const StarSmall = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 0.417L13.05 6.95L19.583 10L13.05 13.05L10 19.583L6.95 13.05L0.417 10L6.95 6.95L10 0.417Z" fill="#3062FF" />
  </svg>
);

function ContactCard({
  icon,
  title,
  value,
  description,
  onClick,
  delay,
}: {
  icon: JSX.Element;
  title: string;
  value: string;
  description: string;
  onClick: () => void;
  delay: number;
}) {
  const [copied, setCopied] = useState(false);

  const handleClick = () => {
    onClick();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.38, delay, ease: "easeOut" }}
      whileHover={{ y: -3, boxShadow: "0 12px 26px rgba(48,98,255,0.14)" }}
      className="group flex h-[142px] cursor-pointer items-center rounded-[10px] border-0 bg-white p-0 text-left"
      style={{ boxShadow: "0 4px 8px rgba(217,217,217,0.31)" }}
    >
      <div className="flex w-full items-center gap-5 px-6 py-4">
        <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center">
          {icon}
        </div>
        <div
          className="flex min-w-0 flex-1 flex-col justify-center"
          style={{ width: 0 }}
        >
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 500,
              fontSize: 23,
              lineHeight: "30px",
              color: "#111827",
              margin: 0,
              whiteSpace: "nowrap",
            }}
          >
            {title}
          </p>
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 23,
              lineHeight: "30px",
              color: "#111827",
              margin: 0,
              marginTop: 4,
              whiteSpace: "nowrap",
            }}
          >
            {copied ? "✓ 已复制" : value}
          </p>
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 15,
              lineHeight: "22px",
              color: "#9197a4",
              margin: 0,
              marginTop: 8,
              whiteSpace: "nowrap",
            }}
          >
            {description}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

export function ContactSection() {
  const copyToClipboard = (value: string) => {
    navigator.clipboard.writeText(value).catch(() => {});
  };

  return (
    <section
      id="contact"
      className="home-section contact-cover"
      style={{ scrollMarginTop: 72 }}
    >
      <div
        className="home-section-bg"
        style={{
          backgroundImage: `url(${imgContactBg})`,
          backgroundPosition: "center center",
        }}
      />
      <div className="contact-brand-mask" aria-hidden="true" />
      <div className="contact-portfolio-mask" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="contact-content home-content-container home-stage"
        style={{ minHeight: 1200, paddingTop: 0 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute"
          style={{ left: 180, top: 271 }}
        >
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: 60,
              lineHeight: "70px",
              letterSpacing: "-0.03em",
              color: "#111827",
              margin: 0,
            }}
          >
            Let&apos;s <span style={{ color: "#326bfb" }}>Connect.</span>
          </h2>
          <p
            style={{
              fontFamily: "'Alibaba PuHuiTi 3.0', 'Alibaba PuHuiTi', 'PingFang SC', sans-serif",
              fontWeight: 300,
              fontSize: 25,
              lineHeight: "46px",
              color: "#111827",
              margin: 0,
              marginTop: 20,
              whiteSpace: "nowrap",
            }}
          >
            期待与你一起设计更好的体验。
          </p>
        </motion.div>

        <div className="absolute" style={{ left: 430, top: 156 }}>
          <div
            className="rounded-full"
            style={{
              width: 214,
              height: 214,
              background: "linear-gradient(135deg, rgba(215,228,253,0.28), rgba(240,244,251,0.16))",
            }}
          />
        </div>
        <div className="absolute" style={{ left: 104, top: 306 }}>
          <div
            className="rounded-full"
            style={{
              width: 78,
              height: 78,
              background: "linear-gradient(135deg, rgba(215,228,253,0.2), rgba(240,244,251,0.08))",
            }}
          />
        </div>
        <div className="absolute" style={{ left: 444, top: 258 }}>
          <StarSmall />
        </div>

        <div
          className="absolute flex flex-col items-center"
          style={{
            left: 110,
            top: 874,
            width: 1221,
          }}
        >
          <div
            className="w-full rounded-[20px] border border-[rgba(255,255,255,0.72)]"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.22) 100%)",
              boxShadow: "0 10px 26px rgba(237,239,244,0.9)",
              backdropFilter: "blur(10px)",
              padding: "24px 30px 28px",
            }}
          >
            <div
              className="grid gap-[27px]"
              style={{
                width: "100%",
                gridTemplateColumns: "repeat(3, 365px)",
              }}
            >
              <ContactCard
                icon={<PhoneIcon />}
                title="电话联系"
                value="13521082761"
                description="打电话，我们一起聊聊设计"
                delay={0.04}
                onClick={() => copyToClipboard("13521082761")}
              />
              <ContactCard
                icon={<WeChatIcon />}
                title="添加微信"
                value="liudana312061"
                description="扫描上方二维码，与我直接沟通"
                delay={0.1}
                onClick={() => copyToClipboard("liudana312061")}
              />
              <ContactCard
                icon={<EmailIcon />}
                title="邮件联系"
                value="liuyujia58@163.com"
                description="期待收到您的来信，我会及时回复"
                delay={0.16}
                onClick={() => copyToClipboard("liuyujia58@163.com")}
              />
            </div>
          </div>

          <div
            className="absolute left-[-110px] right-[-110px] top-[182px]"
            style={{
              height: 232,
              background: "linear-gradient(180deg, rgba(244,246,250,0) 0%, #f4f4f9 44%)",
              zIndex: -1,
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.12, ease: "easeOut" }}
            className="mt-[24px] flex items-center gap-3"
          >
            <StarSmall />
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
              感谢您的关注，期待与您一起创造更多可能～
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
