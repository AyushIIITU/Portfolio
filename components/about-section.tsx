"use client";

import { Download } from "lucide-react";
import { Button } from "./ui/button";
import { Section } from "./section";

const RESUME_URL =
  "https://drive.google.com/file/d/1NAtVKFQdl_TaHJB3HwQca1QukV-NtAUC/view?usp=sharing";

export function AboutSection() {
  return (
    <Section id="about" title="About">
      <div className="max-w-prose space-y-5 text-lg leading-relaxed">
        <p>
          I&apos;m an AI engineer at Cinemachines, where I work on AI orchestration, AI-based ads and
          chatbot systems built on RAG and multi-agent architectures, along with the pipelines that
          deploy them.
        </p>
        <p className="text-muted-foreground">
          I started out building web apps with the MERN stack and moved into Python and generative
          AI. Today I mostly work with LangChain, LangGraph, FastAPI and vector search, and I&apos;ve
          also built computer vision apps with YOLO and TensorFlow.
        </p>
        <p className="text-muted-foreground">
          Outside work, I enjoy hackathons and side projects. In my free time, I love playing chess,
          exploring new music and reading books.
        </p>
      </div>
      <Button asChild variant="outline" className="mt-8">
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
          <Download className="mr-2 h-4 w-4" /> Download my resume
        </a>
      </Button>
    </Section>
  );
}
