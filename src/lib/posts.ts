
import { getCollection } from "astro:content";
import type { Language } from "../data/categories";

// 获取指定语言的所有已发布文章，按日期倒序排列
export async function getPublishedPosts(lang: Language) {
  const posts = await getCollection(
    "posts",
    ({ data }) => data.lang === lang && !data.draft
  );

  return posts.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );
}

// 获取指定一级栏目的文章
export async function getPostsBySection(
  lang: Language,
  section: string
) {
  const posts = await getPublishedPosts(lang);

  return posts.filter(
    (post) => post.data.section === section
  );
}

// 获取指定二级分类的文章
export async function getPostsByCategory(
  lang: Language,
  section: string,
  category: string
) {
  const posts = await getPublishedPosts(lang);

  return posts.filter(
    (post) =>
      post.data.section === section &&
      post.data.category === category
  );
}

// 根据翻译关联 ID 获取另一种语言的文章
export async function getTranslation(
  translationKey: string,
  currentLang: Language
) {
  const posts = await getCollection(
    "posts",
    ({ data }) =>
      data.translationKey === translationKey &&
      data.lang !== currentLang &&
      !data.draft
  );

  return posts[0];
}
