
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
    title: z.string(),
    description: z.string(),
    lang: z.enum(["zh", "en"]),

    // 新格式：完整分类，例如 academic/physics
    classification: z.string().optional(),

    // 旧格式：兼容现有文章
    section: z.string().optional(),
    category: z.string().optional(),

    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    translationKey: z.string().optional(),
  }).superRefine((data, ctx) => {
    let sectionSlug = data.section;
    let categorySlug = data.category;

    // 优先解析新格式
    if (data.classification) {
      const parts = data.classification.split("/");

      if (parts.length !== 2 || !parts[0] || !parts[1]) {
        ctx.addIssue({
          code: "custom",
          path: ["classification"],
          message: "分类格式错误，应为 section/category",
        });
        return;
      }

      sectionSlug = parts[0];
      categorySlug = parts[1];
    }

    if (!sectionSlug || !categorySlug) {
      ctx.addIssue({
        code: "custom",
        path: ["classification"],
        message: "必须填写完整分类",
      });
      return;
    }

    const section = sections.find(
      (item) => item.slug === sectionSlug
    );

    if (!section) {
      ctx.addIssue({
        code: "custom",
        path: ["classification"],
        message: `不存在的一级栏目：${sectionSlug}`,
      });
      return;
    }

    const category = section.categories.find(
      (item) => item.slug === categorySlug
    );

    if (!category) {
      ctx.addIssue({
        code: "custom",
        path: ["classification"],
        message: `分类 ${categorySlug} 不属于栏目 ${sectionSlug}`,
      });
    }
  }).transform((data) => {
    const [sectionSlug, categorySlug] = data.classification
      ? data.classification.split("/")
      : [data.section!, data.category!];

    return {
      ...data,
      section: sectionSlug,
      category: categorySlug,
    };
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
