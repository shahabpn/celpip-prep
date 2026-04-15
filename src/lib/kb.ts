import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const KB_ROOT = path.join(process.cwd(), "..", "kb");

export type Section = "reading" | "writing" | "listening" | "speaking";

export const SECTIONS: { id: Section; title: string; tagline: string }[] = [
  { id: "reading", title: "Reading", tagline: "4 parts · 55–60 min · 38 questions" },
  { id: "writing", title: "Writing", tagline: "2 tasks · 53 min · 150–200 words each" },
  { id: "listening", title: "Listening", tagline: "6 parts · 47–55 min · 38 questions" },
  { id: "speaking", title: "Speaking", tagline: "8 tasks · 15–20 min · recorded" },
];

export type Lesson = {
  slug: string;
  title: string;
  html: string;
  frontmatter: Record<string, unknown>;
};

function readYaml<T = unknown>(p: string): T | null {
  if (!fs.existsSync(p)) return null;
  return yaml.load(fs.readFileSync(p, "utf8")) as T;
}

async function mdToHtml(markdown: string): Promise<string> {
  const processed = await remark().use(remarkHtml).process(markdown);
  return processed.toString();
}

async function readMd(p: string): Promise<{ html: string; frontmatter: Record<string, unknown> } | null> {
  if (!fs.existsSync(p)) return null;
  const raw = fs.readFileSync(p, "utf8");
  const { content, data } = matter(raw);
  const html = await mdToHtml(content);
  return { html, frontmatter: data };
}

async function readLessons(section: Section, folder = "lessons"): Promise<Lesson[]> {
  const dir = path.join(KB_ROOT, section, folder);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  const lessons: Lesson[] = [];
  for (const file of files) {
    const full = path.join(dir, file);
    const raw = fs.readFileSync(full, "utf8");
    const { content, data } = matter(raw);
    const html = await mdToHtml(content);
    lessons.push({
      slug: file.replace(/\.md$/, ""),
      title: (data.title as string) || file.replace(/\.md$/, ""),
      html,
      frontmatter: data,
    });
  }
  return lessons;
}

export type SectionData = {
  id: Section;
  overview: { html: string; frontmatter: Record<string, unknown> } | null;
  lessons: Lesson[];
  examples: Lesson[];
  formats: unknown;
  strategies: unknown;
  phrases: unknown;
  templates: unknown;
  rubric: unknown;
  noteTaking: { html: string; frontmatter: Record<string, unknown> } | null;
};

export async function getSection(section: Section): Promise<SectionData> {
  const dir = path.join(KB_ROOT, section);
  const overview = await readMd(path.join(dir, "overview.md"));
  const lessons = await readLessons(section, "lessons");
  const examples = await readLessons(section, "examples");
  const formats =
    readYaml(path.join(dir, "question-formats.yaml")) ??
    readYaml(path.join(dir, "task-formats.yaml"));
  const strategies = readYaml(path.join(dir, "strategies.yaml"));
  const phrases = readYaml(path.join(dir, "phrases.yaml"));
  const templates = readYaml(path.join(dir, "templates.yaml"));
  const rubric = readYaml(path.join(dir, "rubric.yaml"));
  const noteTaking = await readMd(path.join(dir, "note-taking.md"));
  return {
    id: section,
    overview,
    lessons,
    examples,
    formats,
    strategies,
    phrases,
    templates,
    rubric,
    noteTaking,
  };
}

export function getVocabulary(): unknown {
  return readYaml(path.join(KB_ROOT, "vocabulary.yaml"));
}

export function getCommonErrors(): unknown {
  return readYaml(path.join(KB_ROOT, "common-errors.yaml"));
}
