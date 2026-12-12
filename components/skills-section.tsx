"use client";

import { Section } from "./section";

const skillCategories = [
  {
    name: "AI & LLMs",
    skills: ["LangChain", "LangGraph", "RAG", "Multi-agent systems", "FAISS", "OpenAI", "Gemini", "Ollama"]
  },
  {
    name: "ML & Vision",
    skills: ["YOLO", "TensorFlow", "BERT", "HuggingFace"]
  },
  {
    name: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "Express", "REST APIs", "WebSockets"]
  },
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Material UI", "Redux"]
  },
  {
    name: "Database",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "SQLite"]
  },
  {
    name: "DevOps & Cloud",
    skills: ["Git", "GitHub Actions", "Docker", "AWS", "Vercel"]
  },
  {
    name: "Mobile",
    skills: ["React Native", "Expo", "Flutter"]
  },
  {
    name: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "C++", "Go"]
  }
];

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills" intro="The tools I reach for, grouped by the work they do.">
      <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {skillCategories.map((category) => (
          <div key={category.name}>
            <dt className="font-medium">{category.name}</dt>
            <dd className="mt-1.5 leading-relaxed text-muted-foreground">{category.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
