"use client";

import { Button } from "./ui/button";
import { RESUME_URL } from "./navbar";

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

export function AboutSection() {
  return (
    <section id="about" className="wrap py-24 lg:py-32">
      <h2 className="display text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95]">About</h2>
      <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="display text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.02em]">
            I work on AI orchestration at Cinemachines: ads made by AI, chatbots built on RAG and
            multi-agent setups, and the pipelines that deploy them.
          </p>
          <div className="mt-8 max-w-[36rem] space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              I started out building web apps with the MERN stack and moved into Python and
              generative AI. Today I mostly use LangChain, LangGraph, FastAPI and vector search,
              and I&apos;ve built computer vision apps with YOLO and TensorFlow.
            </p>
            <p>
              Outside work I enjoy hackathons and side projects. In my free time I play chess,
              look for new music and read.
            </p>
          </div>
          <Button asChild variant="outline" size="lg" className="mt-10">
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
              Download my resume ↗
            </a>
          </Button>
        </div>

        <div id="skills" className="lg:col-span-5">
          <h3 className="display text-2xl font-semibold">What I work with</h3>
          <dl className="mt-6">
            {skillCategories.map((category) => (
              <div
                key={category.name}
                className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-t border-foreground/15 py-4 last:border-b"
              >
                <dt className="font-medium">{category.name}</dt>
                <dd className="leading-relaxed text-muted-foreground">{category.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
