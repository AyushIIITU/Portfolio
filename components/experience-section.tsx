"use client";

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
    <section id="experience" className="wrap py-24 lg:py-32">
      <h2 className="display text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95]">
        Experience
      </h2>
      <ol className="mt-16 space-y-20 lg:mt-24">
        {experiences.map((exp) => (
          <li key={exp.id} className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h3 className="display text-[clamp(1.875rem,3.2vw,2.75rem)] font-semibold leading-[1.05]">
                {exp.company}
              </h3>
              <p className="mt-3 text-lg font-medium">{exp.role}</p>
              <p className="mt-1 text-[15px] text-muted-foreground">
                {exp.period}, {exp.location.toLowerCase()}
                {exp.note ? `. ${exp.note}.` : ""}
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xl leading-relaxed">{exp.description}</p>
              <ul className="mt-6 space-y-3">
                {exp.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-4 leading-relaxed text-muted-foreground">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" />
                    <span>{achievement}.</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
                Worked with {exp.skills.join(", ")}.
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
