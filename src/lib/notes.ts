
import { getCollection } from "astro:content";
import type { Language } from "../data/categories";

// 获取指定语言的所有已发布随手记录，按日期倒序排列
export async function getPublishedNotes(lang: Language) {
  const notes = await getCollection(
    "notes",
    ({ data }) => data.lang === lang && !data.draft
  );

  return notes.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );
}

// 根据翻译关联 ID 获取另一种语言的记录
export async function getNoteTranslation(
  translationKey: string,
  currentLang: Language
) {
  const notes = await getCollection(
    "notes",
    ({ data }) =>
      data.translationKey === translationKey &&
      data.lang !== currentLang &&
      !data.draft
  );

  return notes[0];
}
