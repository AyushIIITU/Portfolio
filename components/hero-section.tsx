"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { askAssistant } from "@/lib/ask-assistant";

const SUGGESTIONS = [
  "What does Ayush build at Cinemachines?",
  "Which AI projects has he shipped?",
  "What is his tech stack?",
];

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  const [question, setQuestion] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const text = question.trim();
    if (!text) {
      askAssistant();
      return;
    }
    askAssistant(text);
    setQuestion("");
  };

  return (
    <section id="top" className="relative">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16 lg:pb-28">
        <div className="max-w-2xl">
          <motion.h1
            custom={0}
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl"
          >
            Ayush
          </motion.h1>
          <motion.p
            custom={1}
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="mt-5 max-w-[36rem] text-xl leading-relaxed text-foreground/80 sm:text-2xl sm:leading-snug"
          >
            AI engineer at Cinemachines. I build LLM agents, retrieval systems and computer vision
            apps, and the pipelines that put them in front of real users.
          </motion.p>

          <motion.form
            custom={2}
            initial="hidden"
            animate="visible"
            variants={reveal}
            onSubmit={submit}
            className="mt-10"
            aria-label="Ask my AI assistant"
          >
            <label htmlFor="hero-question" className="text-sm font-medium">
              Ask my AI assistant about my work
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-xl border bg-card p-2 pl-4 shadow-sm transition-shadow focus-within:border-primary/60 focus-within:shadow-md">
              <span aria-hidden="true" className="font-mono text-primary">
                &gt;
              </span>
              <input
                id="hero-question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="What has Ayush built with RAG?"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent py-2 font-mono text-[15px] outline-none placeholder:text-muted-foreground/80"
              />
              <Button type="submit" size="icon" className="shrink-0 rounded-lg" aria-label="Ask">
                <ArrowUp className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => askAssistant(suggestion)}
                  className="rounded-full border bg-background px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </motion.form>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button asChild>
              <Link href="#projects">See my projects</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="#contact">Get in touch</Link>
            </Button>
            <div className="ml-1 flex items-center">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com/AyushIIITU" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.linkedin.com/in/ayush-ba444b257" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="mailto:ayush01122004@gmail.com" aria-label="Email">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={reveal}
          className="order-first w-28 sm:w-40 lg:order-none lg:w-72"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border bg-muted">
            <Image
              src="https://iiitu.ac.in/DevTeam/AYUSH%20KUMAR.jpg"
              alt="Portrait of Ayush"
              fill
              sizes="(min-width: 1024px) 18rem, 13rem"
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
