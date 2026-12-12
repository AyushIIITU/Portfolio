"use client";

import Image from "next/image";
import { Button } from "./ui/button";
import { askAssistant } from "@/lib/ask-assistant";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  category: string[];
  short?: string;
}

const projects: Project[] = [
  {
    id: 7,
    title: "AI Portfolio Chatbot (RAG)",
    description: "A retrieval-augmented chatbot built into this site that answers questions about my work. It embeds the portfolio's content with HuggingFace sentence-transformers, searches it with FAISS through LangChain, and generates answers through OpenRouter's free models (with Perplexity as a fallback) from a Next.js API route.",
    image: "/coustomChatbot.png",
    tags: ["LangChain", "RAG", "FAISS", "HuggingFace", "OpenRouter", "Next.js"],
    liveUrl: "https://portfolio-ayushiiitus-projects.vercel.app/?open=true",
    liveLabel: "Try it",
    githubUrl: "https://github.com/AyushIIITU/Portfolio-ChatBot",
    category: ["web", "ai"],
  },
  {
    id: 5,
    title: "AI Study Notes & MCQ Generator (GeinAi)",
    description: "GeinAi turns YouTube videos and PDFs into study notes and multiple-choice questions. It extracts the content, indexes it for retrieval and generates questions with a local LLM. Built with Python, LangChain and Ollama, with a Flutter app on top.",
    image: "/chatbot.webp",
    tags: ["Python", "LangChain", "Ollama", "FAISS", "Flutter", "SQLite"],
    liveUrl: "https://documenter.getpostman.com/view/32615809/2sAYXEDJ1e",
    liveLabel: "API docs",
    githubUrl: "https://github.com/AyushIIITU/IIITU-Hackathon-Backend",
    category: ["ai", "mobile"],
  },
  {
    id: 4,
    title: "Road Damage Detection App (RoadSense)",
    description: "RoadSense spots road damage from photos and reports it in real time. A YOLO model detects potholes and cracks, and a React Native app with WebSocket updates handles tracking, reports and alerts for road maintenance. Finalist at the UYIR Road Safety Hackathon.",
    image: "/roadDamage.png",
    tags: ["YOLO", "Python", "React Native", "Expo", "WebSockets", "MongoDB"],
    liveUrl: "https://drive.google.com/file/d/1JuoTKgZAW7sPpliZe74aSjkN_ZpjibFX/view?resourcekey",
    liveLabel: "Watch demo",
    githubUrl: "https://github.com/AyushIIITU/RoadSafty",
    category: ["mobile", "ai"],
  },
  {
    id: 3,
    title: "AI Greeting Card Platform (MetaCard)",
    short: "Personal greeting cards written by the Gemini API.",
    description: "MetaCard lets people create and share personalized virtual cards for greetings, wishes and events. The Gemini API writes the card messages, and each card can be shared across platforms with a link.",
    image: "/metacard.png",
    tags: ["React", "Node.js", "Gemini API", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://metacard.me",
    githubUrl: "https://github.com/AyushIIITU/Meta-Cards",
    category: ["web", "ai"],
  },
  {
    id: 2,
    title: "Productivity App with ML Insights (Daily-Do)",
    short: "Study timer and progress app with BERT-powered insights.",
    description: "Daily-Do is a collaborative productivity app with a real-time study timer, profile sharing for peer support and daily progress entries. BERT and TensorFlow models power its analytics and insights.",
    image: "/dailydo.png",
    tags: ["React", "Node.js", "Python", "BERT", "TensorFlow", "Tailwind CSS"],
    liveUrl: "https://www.youtube.com/watch?v=MlHh5dJS2BE",
    liveLabel: "Watch demo",
    githubUrl: "https://github.com/AyushIIITU/Daily-Done",
    category: ["web", "ai"],
  },
  {
    id: 1,
    title: "Campus Management System",
    short: "Complaints, laundry, bus booking and tasks for IIIT Una.",
    description: "A campus management platform for IIIT Una that handles complaints and applications, laundry tracking, bus booking and task assignment in one place.",
    image: "/IIIT-UNA.png",
    tags: ["React", "Node.js", "MongoDB", "Bootstrap"],
    liveUrl: "https://www.youtube.com/watch?v=ZEZ7gy2EYAk",
    liveLabel: "Watch demo",
    githubUrl: "https://github.com/AyushIIITU/Campus-Management-System",
    category: ["web"],
  },
  {
    id: 6,
    title: "Accessible E-Commerce Website (BlindKart)",
    short: "A shop built for visually impaired people, with audio feedback.",
    description: "BlindKart is an e-commerce site designed for visually impaired shoppers, with audio feedback for keyboard actions and guided navigation. Built with JavaScript, Node.js and MySQL.",
    image: "/blindkart.png",
    tags: ["JavaScript", "Node.js", "MySQL", "HTML", "CSS"],
    liveUrl: "http://blind-kart2.s3-website.ap-south-1.amazonaws.com/",
    githubUrl: "https://github.com/AyushIIITU/BlindKart-Project",
    category: ["web"],
  },
];

const FEATURED_COUNT = 3;

export function ProjectsSection() {
  const featured = projects.slice(0, FEATURED_COUNT);
  const rest = projects.slice(FEATURED_COUNT);

  return (
    <section id="work" className="wrap py-24 lg:py-32">
      <h2 className="display text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95]">
        Selected work
      </h2>

      <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-36">
        {featured.map((project, index) => (
          <FeaturedProject key={project.id} project={project} flip={index % 2 === 1} isAssistant={index === 0} />
        ))}
      </div>

      <div className="mt-28 lg:mt-40">
        <h3 className="display text-3xl font-semibold sm:text-4xl">More projects</h3>
        <ul className="mt-8">
          {rest.map((project) => (
            <li key={project.id} className="border-t border-foreground/15 last:border-b">
              <IndexRow project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function splitTitle(title: string) {
  // "AI Greeting Card Platform (MetaCard)" -> name "MetaCard", kind "AI Greeting Card Platform"
  const match = title.match(/^(.*)\s\(([^)]+)\)$/);
  return match ? { name: match[2], kind: match[1] } : { name: title, kind: "" };
}

function FeaturedProject({
  project,
  flip,
  isAssistant,
}: {
  project: Project;
  flip: boolean;
  isAssistant: boolean;
}) {
  const { name, kind } = splitTitle(project.title);
  const displayName = isAssistant ? "The assistant on this site" : name;
  const displayKind = isAssistant ? "Portfolio chatbot (RAG)" : kind;

  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
      <a
        href={project.liveUrl ?? project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={`group block overflow-hidden rounded-[1.25rem] bg-muted lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <div className="relative aspect-[16/10]">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025]"
          />
        </div>
      </a>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        {displayKind && <p className="text-[15px] font-medium text-muted-foreground">{displayKind}</p>}
        <h3 className="display mt-2 text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1]">
          {displayName}
        </h3>
        <p className="mt-6 text-lg leading-relaxed">{project.description}</p>
        <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
          Built with {project.tags.join(", ")}.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {isAssistant ? (
            <Button onClick={() => askAssistant()}>Ask it a question</Button>
          ) : (
            project.liveUrl && (
              <Button asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  {project.liveLabel ?? "Visit site"} ↗
                </a>
              </Button>
            )
          )}
          <TextLink href={project.githubUrl}>Read the code ↗</TextLink>
        </div>
      </div>
    </article>
  );
}

function IndexRow({ project }: { project: Project }) {
  const { name } = splitTitle(project.title);
  return (
    <div className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
      <h4 className="display text-2xl font-semibold sm:col-span-4">{name}</h4>
      <p className="leading-relaxed text-muted-foreground sm:col-span-5">
        {project.short ?? project.description}
      </p>
      <div className="flex gap-5 text-[15px] sm:col-span-3 sm:justify-end">
        {project.liveUrl && (
          <TextLink href={project.liveUrl}>{project.liveLabel ?? "Visit site"} ↗</TextLink>
        )}
        <TextLink href={project.githubUrl}>Code ↗</TextLink>
      </div>
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center font-medium underline decoration-foreground/25 decoration-2 underline-offset-[6px] transition-colors duration-150 hover:decoration-foreground sm:min-h-0"
    >
      {children}
    </a>
  );
}
