"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { motion, useInView } from "framer-motion";

const projects: Project[] = [
  {
    id: 7,
    title: "AI Portfolio Chatbot (RAG)",
    description: "A retrieval-augmented chatbot built into this site that answers questions about my work. It embeds the portfolio's content with HuggingFace sentence-transformers, searches it with FAISS through LangChain, and generates answers through OpenRouter's free models (with Perplexity as a fallback) from a Next.js API route.",
    image: "/coustomChatbot.png",
    tags: ["LangChain", "RAG", "FAISS", "HuggingFace", "OpenRouter", "Next.js"],
    liveUrl: "https://portfolio-ayushiiitus-projects.vercel.app/?open=true",
    liveLabel: "Try It",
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
    liveLabel: "API Docs",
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
    liveLabel: "Watch Demo",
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
    liveLabel: "Watch Demo",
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
    liveLabel: "Watch Demo",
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
  const [activeTab, setActiveTab] = useState("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const filteredProjects = activeTab === "all" 
    ? projects 
    : projects.filter(project => project.category.some(category => category === activeTab));

    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <section id="projects" className="py-20" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">My Projects</h2>
          <p className="mt-4 text-muted-foreground">AI products, computer vision apps and the full-stack work behind them</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs defaultValue="all" className="mb-12" onValueChange={setActiveTab}>
            <div className="flex justify-center">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="web">Web</TabsTrigger>
                <TabsTrigger value="mobile">Mobile</TabsTrigger>
                <TabsTrigger value="ai">AI</TabsTrigger>
                {/* <TabsTrigger value="data">Data</TabsTrigger> */}
              </TabsList>
            </div>
            
            <TabsContent value="all" className="mt-8">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project) => (
                  <motion.div key={project.id} variants={itemVariants} className="h-full">
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="web" className="mt-8">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project) => (
                  <motion.div key={project.id} variants={itemVariants} className="h-full">
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="mobile" className="mt-8">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project) => (
                  <motion.div key={project.id} variants={itemVariants} className="h-full">
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="ai" className="mt-8">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project) => (
                  <motion.div key={project.id} variants={itemVariants} className="h-full">
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="data" className="mt-8">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project) => (
                  <motion.div key={project.id} variants={itemVariants} className="h-full">
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}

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
function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="h-full"
    >
      <Card className="flex h-full flex-col overflow-hidden transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform hover:scale-105"
          />
        </div>
        <CardHeader>
          <CardTitle>{project.title}</CardTitle>
          <CardDescription>{project.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag:string, index:number) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.1 }}
              >
                <Badge variant="secondary">{tag}</Badge>
              </motion.div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="mt-auto flex justify-between">
          <Button variant="outline" size="sm" asChild>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" /> Code
            </a>
          </Button>
         {project?.liveUrl && <Button size="sm" asChild>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" /> {project.liveLabel ?? "Live Demo"}
            </a>
          </Button>}
        </CardFooter>
      </Card>
    </motion.div>
  );
}