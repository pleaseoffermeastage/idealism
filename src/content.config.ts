
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { sections } from "./data/categories";

const posts = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/posts",
  }),

  schema: z.object({
    // 文章标题
    title: z.string(),

    // 文章摘要
    description: z.string(),

    // 文章语言
    lang: z.enum(["zh", "en"]),

    // 一级栏目
    section: z.string(),

    // 二级分类
    category: z.string(),

    // 标签
    tags: z.array(z.string()).default([]),

    // 封面图片
    cover: z.string().optional(),

    // 发布日期
    pubDate: z.coerce.date(),

    // 是否为草稿
    draft: z.boolean().default(false),

    // 中英文文章关联 ID
    translationKey: z.string().optional(),
  }).superRefine((data, ctx) => {
    // 检查一级栏目是否存在
    const section = sections.find(
      (item) => item.slug === data.section
    );

    if (!section) {
      ctx.addIssue({
        code: "custom",
        path: ["section"],
        message: `不存在的一级栏目：${data.section}`,
      });
      return;
    }

    // 检查二级分类是否属于该一级栏目
    const category = section.categories.find(
      (item) => item.slug === data.category
    );

    if (!category) {
      ctx.addIssue({
        code: "custom",
        path: ["category"],
        message: `分类 ${data.category} 不属于栏目 ${data.section}`,
      });
    }
  }),
});

// 随手记录内容集合
const notes = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/notes",
  }),

  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(["zh", "en"]),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    translationKey: z.string().optional(),
  }),
});

export const collections = { posts, notes };
