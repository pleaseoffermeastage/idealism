
export type Language = "zh" | "en";

export interface Category {
  slug: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
}

export interface Section {
  slug: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  categories: Category[];
}

export const sections: Section[] = [
  {
    slug: "academic",
    name: {
      zh: "学术",
      en: "Academic",
    },
    description: {
      zh: "探索思想、自然与生命的基本问题。",
      en: "Exploring fundamental questions about ideas, nature and life.",
    },
    categories: [
      {
        slug: "philosophy",
        name: { zh: "唯心哲学", en: "Idealist Philosophy" },
        description: {
          zh: "关于意识、思想、存在与世界本质的探索。",
          en: "Exploring consciousness, thought, existence and reality.",
        },
      },
      {
        slug: "physics",
        name: { zh: "物理", en: "Physics" },
        description: {
          zh: "研究物质、能量、空间、时间及其基本规律。",
          en: "Exploring matter, energy, space, time and fundamental laws.",
        },
      },
      {
        slug: "biotechnology",
        name: { zh: "生物技术", en: "Biotechnology" },
        description: {
          zh: "探索生命科学、生物技术及相关知识。",
          en: "Exploring life sciences and biotechnology.",
        },
      },
    ],
  },
  {
    slug: "literature",
    name: {
      zh: "文学短剧",
      en: "Literature & Drama",
    },
    description: {
      zh: "构思、故事、小说与戏剧创作。",
      en: "Ideas, stories, fiction and dramatic writing.",
    },
    categories: [
      {
        slug: "planning",
        name: { zh: "计划", en: "Planning" },
        description: {
          zh: "文学创作构思、计划与项目规划。",
          en: "Creative concepts, plans and writing projects.",
        },
      },
      {
        slug: "stories",
        name: { zh: "小说", en: "Short Stories" },
        description: {
          zh: "小说、故事与虚构作品。",
          en: "Fiction, stories and creative writing.",
        },
      },
      {
        slug: "dramas",
        name: { zh: "短剧", en: "Short Dramas" },
        description: {
          zh: "短剧剧本、人物与情节创作。",
          en: "Short drama scripts, characters and plots.",
        },
      },
    ],
  },
  {
    slug: "principles",
    name: {
      zh: "万物原理",
      en: "Principles of Everything",
    },
    description: {
      zh: "从日常观察出发，记录对世界的理解。",
      en: "Understanding the world through observation and reflection.",
    },
    categories: [
      {
        slug: "miscellany",
        name: { zh: "杂记", en: "Miscellany" },
        description: {
          zh: "各种知识、信息与零散记录。",
          en: "Knowledge, information and miscellaneous notes.",
        },
      },
      {
        slug: "reflections",
        name: { zh: "杂感", en: "Reflections" },
        description: {
          zh: "对社会、世界与各种现象的个人思考。",
          en: "Personal thoughts on society, the world and everyday phenomena.",
        },
      },
      {
        slug: "life",
        name: { zh: "生活", en: "Life" },
        description: {
          zh: "生活经验、日常观察与个人记录。",
          en: "Life experiences, observations and personal records.",
        },
      },
    ],
  },
  {
    slug: "trading",
    name: {
      zh: "投机交易",
      en: "Speculative Trading",
    },
    description: {
      zh: "交易理论、市场观察与实战复盘。",
      en: "Trading theory, market observation and practical reviews.",
    },
    categories: [
      {
        slug: "theory",
        name: { zh: "理论", en: "Theory" },
        description: {
          zh: "交易理念、市场规律与策略研究。",
          en: "Trading concepts, market principles and strategy research.",
        },
      },
      {
        slug: "reviews",
        name: { zh: "复盘", en: "Reviews" },
        description: {
          zh: "市场走势分析、交易记录与经验总结。",
          en: "Market analysis, trading journals and lessons learned.",
        },
      },
      {
        slug: "trading",
        name: { zh: "交易", en: "Trading" },
        description: {
          zh: "实际交易、策略执行与交易管理。",
          en: "Live trading, strategy execution and trade management.",
        },
      },
    ],
  },
];
