"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import { askAssistant } from "@/lib/ask-assistant";

const SUGGESTIONS = [
  "What does Ayush build at Cinemachines?",
  "Which AI projects has he shipped?",
  "What's his stack?",
];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export function HeroSection() {
  const [question, setQuestion] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const text = question.trim();
    askAssistant(text || undefined);
    setQuestion("");
  };

  return (
    <section id="top" className="wrap pb-24 pt-4 sm:pt-10 lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col lg:justify-center lg:pb-20 lg:pt-4">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="lg:col-span-8">
          <h1 className="rise display text-[clamp(2.9rem,6.4vw,6.25rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
            AI engineer building RAG, agents and vision apps.
          </h1>
          <p
            className="rise mt-7 max-w-[38rem] text-lg leading-relaxed text-muted-foreground sm:text-xl"
            style={delay(80)}
          >
            I&apos;m Ayush. At Cinemachines I build retrieval and multi-agent chatbots, AI-made
            ads, and the Docker pipelines that ship them. Before that I led backend work on
            IIIT Una&apos;s website.
          </p>
          <form
            onSubmit={submit}
            aria-label="Ask my AI assistant"
            id="hero-ask" className="rise mt-10"
            style={delay(160)}
          >
            <label htmlFor="hero-question" className="text-[15px] font-medium">
              Ask my assistant about my work. It answers from this site.
            </label>
            <div className="mt-3 flex items-center gap-2 rounded-full bg-foreground p-2 pl-6 text-background">
              <input
                id="hero-question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="What has Ayush built with RAG?"
                autoComplete="off"
                className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-background/55 sm:text-lg"
              />
              <Button type="submit" size="lg" className="shrink-0 bg-background text-foreground hover:bg-background/85">
                Ask
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-muted-foreground">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => askAssistant(suggestion)}
                  className="min-h-11 text-left underline decoration-foreground/25 underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground sm:min-h-0"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </form>
        </div>

        <div
          className="rise order-first w-28 sm:w-40 lg:order-none lg:col-span-4 lg:w-full lg:pt-3"
          style={delay(40)}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-muted lg:aspect-auto lg:h-full lg:min-h-[30rem]">
            <Image
              src="https://iiitu.ac.in/DevTeam/AYUSH%20KUMAR.jpg"
              alt="Portrait of Ayush"
              fill
              sizes="(min-width: 1024px) 26rem, 11rem"
              className="object-cover grayscale contrast-[1.05]"
              priority
            />
          </div>
        </div>
      </div>

    </section>
  );
}
