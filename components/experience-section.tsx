"use client";

import Image from "next/image";
import { Section } from "./section";

interface Experience {
  id: number;
  role: string;
  note?: string;
  company: string;
  logo: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  skills: string[];
}

const experiences: Experience[] = [
  {
    id: 1,
    role: "AI Engineer",
    note: "Joined as an AI intern",
    company: "Cinemachines (BlinkAdz)",
    logo:"https://cinemachines.com/logo.png",
    location: "Remote",
    period: "May 2025 – now",
    description: "Build AI-based advertisements, RAG and multi-agent chatbot systems, and the pipelines that deploy them.",
    achievements: [
      "Engineered AI-based advertisements using dynamic templates for optimized content delivery",
      "Developed a multi-threaded chatbot with RAG and multi-agent systems for domain-specific replies",
      "Built a robust CI/CD pipeline with Docker to automate deployment and ensure scalable, reliable AI service delivery"
    ],
    skills: ["AI/ML", "RAG", "Multi-Agent Systems", "Docker", "CI/CD", "Python", "Chatbot Development"]
  },
  {
    id: 2,
    role: "Backend Lead",
    company: "Indian Institute of Information Technology, Una",
    logo:"https://iiitu.ac.in/Indian_Institute_of_Information_Technology,_Una_logo.png",
    location: "Hybrid",
    period: "Apr 2024 – May 2025",
    description: "Led backend development for the institute website, including the admin and faculty panels.",
    achievements: [
      "Led a team that shipped a new feature improving response time and security",
      "Implemented image optimization that made pages load 5x faster",
      "Applied data structures and algorithms to manage complex data efficiently"
    ],
    skills: ["React", "Tailwind CSS", "Node.js", "JavaScript", "CSS", "Git", "Agile"]
  }


];

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience" intro="Where I've built and shipped.">
      <ol className="space-y-14">
        {experiences.map((exp) => (
          <li key={exp.id} className="grid gap-3 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8">
            <div className="font-mono text-[13px] leading-relaxed text-muted-foreground">
              <p>{exp.period}</p>
              <p>{exp.location}</p>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white p-1">
                  <Image src={exp.logo} alt="" width={40} height={40} className="h-full w-full object-contain" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{exp.role}</h3>
                  <p className="text-muted-foreground">
                    {exp.company}
                    {exp.note ? `. ${exp.note}.` : ""}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-prose leading-relaxed">{exp.description}</p>
              <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                {exp.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[13px] leading-relaxed text-muted-foreground">
                {exp.skills.join(", ")}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
