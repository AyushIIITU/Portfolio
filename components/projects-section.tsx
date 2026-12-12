"use client";

import Image from "next/image";
import { ExternalLink, Github, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Section } from "./section";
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
    description: "BlindKart is an e-commerce site designed for visually impaired shoppers, with audio feedback for keyboard actions and guided navigation. Built with JavaScript, Node.js and MySQL.",
    image: "/blindkart.png",
    tags: ["JavaScript", "Node.js", "MySQL", "HTML", "CSS"],
    liveUrl: "http://blind-kart2.s3-website.ap-south-1.amazonaws.com/",
    githubUrl: "https://github.com/AyushIIITU/BlindKart-Project",
    category: ["web"],
  },
];

export function ProjectsSection() {
  const [featured, ...rest] = projects;

  return (
    <Section
      id="projects"
      title="Projects"
      intro="AI products and computer vision apps, plus the full-stack work behind them."
    >
      <FeaturedProject project={featured} />

      <ul className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2">
        {rest.map((project) => (
          <li key={project.id}>
            <ProjectItem project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Stack({ tags }: { tags: string[] }) {
  return (
    <p className="font-mono text-[13px] leading-relaxed text-muted-foreground">
      {tags.join(", ")}
    </p>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="grid gap-8 rounded-2xl border bg-card p-5 sm:p-8 md:grid-cols-2 md:items-center">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border bg-muted">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 768px) 28rem, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-4">
          <Stack tags={project.tags} />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => askAssistant()}>
            <Sparkles className="mr-2 h-4 w-4" /> Try the assistant
          </Button>
          <Button variant="outline" asChild>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" /> Code
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}

function ProjectItem({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border bg-muted">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">{project.description}</p>
      <div className="mt-3">
        <Stack tags={project.tags} />
      </div>
      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4 text-sm font-medium">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded text-foreground underline-offset-4 hover:underline"
        >
          <Github className="h-4 w-4" /> Code
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded text-primary underline-offset-4 hover:underline"
          >
            <ExternalLink className="h-4 w-4" /> {project.liveLabel ?? "Live site"}
          </a>
        )}
      </div>
    </article>
  );
}
