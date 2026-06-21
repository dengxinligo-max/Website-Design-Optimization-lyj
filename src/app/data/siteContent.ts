export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  enTitle: string;
  description: string;
  heroImage?: string;
  heroPoints: string[];
  tags: string[];
  images: string[];
};

export type AiLabArticle = {
  slug: string;
  title: string;
  category: string;
  description: string;
  date: string;
  readTime: string;
  markdownPath: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "marketing-screen",
    index: "01",
    title: "品质营销大屏",
    enTitle: "B2C MARKETING TOOL",
    description:
      "为家装线下展厅打造核心营销触点，通过大屏交互体验系统化呈现品牌实力与交付保障，帮助销售与设计师更高效地向客户传递品质价值。",
    heroImage: "/content/cases/marketing-screen/banner.png",
    heroPoints: ["品质营销体系搭建", "数据可视化、叙事化表达", "全流程用研保障落地"],
    tags: ["设计中的叙事化表达", "定性与效果验证", "全流程用研保障落地"],
    images: [
      "/content/cases/marketing-screen/5大屏项目封面.jpg",
      "/content/cases/marketing-screen/6项目背景.jpg",
      "/content/cases/marketing-screen/7.jpg",
      "/content/cases/marketing-screen/8.jpg",
      "/content/cases/marketing-screen/9.jpg",
      "/content/cases/marketing-screen/10.jpg",
      "/content/cases/marketing-screen/11.jpg",
      "/content/cases/marketing-screen/12.jpg",
      "/content/cases/marketing-screen/13.jpg",
      "/content/cases/marketing-screen/14.jpg",
      "/content/cases/marketing-screen/15.jpg",
      "/content/cases/marketing-screen/16.jpg",
      "/content/cases/marketing-screen/17.jpg",
      "/content/cases/marketing-screen/18.jpg",
      "/content/cases/marketing-screen/19.jpg",
    ],
  },
  {
    slug: "magic-cube",
    index: "02",
    title: "魔方智能提案",
    enTitle: "AI DESIGN TOOL",
    description:
      "围绕销售提案链路构建智能化工具体验，借助 AI 提升方案输出效率，让复杂信息整理、表达与沟通都更轻量、更稳定。",
    heroImage: "/content/cases/magic-cube/banner.png",
    heroPoints: ["提案效率优化", "AI赋能解决方案", "复杂信息结构化表达"],
    tags: ["设计工具探索", "AI赋能解决方案", "提案效率优化"],
    images: [
      "/content/cases/magic-cube/20项目2.jpg",
      "/content/cases/magic-cube/21.jpg",
      "/content/cases/magic-cube/22.jpg",
      "/content/cases/magic-cube/23.jpg",
      "/content/cases/magic-cube/24.jpg",
      "/content/cases/magic-cube/25.jpg",
      "/content/cases/magic-cube/26.jpg",
      "/content/cases/magic-cube/27.jpg",
      "/content/cases/magic-cube/28.jpg",
      "/content/cases/magic-cube/29.jpg",
    ],
  },
  {
    slug: "dream-car",
    index: "03",
    title: '818 "梦想车"',
    enTitle: "GROWTH CAMPAIGN",
    description:
      "围绕运营节点打造增长活动体验，通过更具参与感的内容机制与页面节奏，提升用户关注、互动与转化效率。",
    heroImage: "/content/cases/dream-car/banner.png",
    heroPoints: ["C端增长活动策略", "游戏化运营体验", "营销节奏设计"],
    tags: ["C端增长活动策略", "游戏化运营体验", "营销节奏设计"],
    images: [
      "/content/cases/dream-car/30.jpg",
      "/content/cases/dream-car/31.jpg",
      "/content/cases/dream-car/32.jpg",
      "/content/cases/dream-car/33.jpg",
      "/content/cases/dream-car/34.jpg",
      "/content/cases/dream-car/35.jpg",
    ],
  },
  {
    slug: "ai-practice",
    index: "04",
    title: "AI共创实践",
    enTitle: "AI EXPLORATION",
    description:
      "从角色设定、内容表达，到网站落地的一次 AI 共创实验，记录我如何与 AI 协作完成设计探索，并沉淀方法与经验。",
    heroPoints: ["AI角色设计思维", "Vibe Coding", "创作工作流实验"],
    tags: ["AI角色设计思维", "Vibe Coding", "创作工作流实验"],
    images: [
      "/content/cases/ai-practice/36项目2.png",
      "/content/cases/ai-practice/37-IP背景why.png",
      "/content/cases/ai-practice/38-IP过程HOW我是如何和 AI 一起完成设计的？.png",
      "/content/cases/ai-practice/39-IP结果这次实验，我沉淀了什么？.png",
    ],
  },
];

export const aiLabArticles: AiLabArticle[] = [
  {
    slug: "ai-design-boundaries",
    title: "AI如何拓展设计师的能力边界",
    category: "AI探索",
    description:
      "从真实工作流与角色设计实验出发，记录 AI 如何参与设计构思、叙事表达与创意发散。",
    date: "2026.06",
    readTime: "6 min",
    markdownPath:
      "/content/ai-lab/重构创意工作流：AI如何成为设计师的「超级设计搭档」.md",
  },
  {
    slug: "alien-warrior-baby",
    title: "外星战士在地球当宝宝：完美婴儿养成记",
    category: "AI科幻小说",
    description: "写给儿子的成长礼物，也是关于爱、身份与家庭的一次科幻想象。",
    date: "2026.05",
    readTime: "6 min",
    markdownPath: "/content/ai-lab/外星战士在地球当宝宝-完美婴儿养成记.md",
  },
  {
    slug: "ancient-earth-camp",
    title: "文明古球——地球夏令营手记",
    category: "AI科幻小说",
    description: "当外星文明第一次来到地球，他们会如何理解人类曾经留下的世界。",
    date: "2026.04",
    readTime: "18 min",
    markdownPath: "/content/ai-lab/文明古球——地球夏令营手记.md",
  },
  {
    slug: "my-ghost-friend",
    title: "我的鬼朋友",
    category: "AI科幻小说",
    description: "一个关于孤独、陪伴与告别的短篇故事，也是一场温柔克制的叙事实验。",
    date: "2026.06",
    readTime: "12 min",
    markdownPath: "/content/ai-lab/我的鬼朋友.md",
  },
];

export const getCaseStudyBySlug = (slug?: string) =>
  caseStudies.find((item) => item.slug === slug);

export const getAiLabArticleBySlug = (slug?: string) =>
  aiLabArticles.find((item) => item.slug === slug);
