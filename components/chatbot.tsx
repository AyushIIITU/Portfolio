"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, ArrowUp, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
type Message = {
  role: "user" | "assistant";
  content: string;
};

const SUGGESTED_QUESTIONS = [
  "What does Ayush work on at Cinemachines?",
  "Which AI projects has Ayush built?",
  "What is Ayush's tech stack?",
  "How can I contact Ayush?",
];

export function Chatbot({ open }: { open: boolean }) {
  const [isOpen, setIsOpen] = useState(() => {
    // Check sessionStorage on initial load
    if (typeof window !== 'undefined') {
      const sessionClosed = sessionStorage.getItem('chatbot-closed');
      if (sessionClosed === 'true') {
        return false;
      }
    }
    return true;
  });
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Ayush's AI assistant. Ask me about Ayush's projects, skills or experience.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Update isOpen when open prop changes (e.g., from URL parameter)
  useEffect(() => {
    if (open !== undefined) {
      setIsOpen(open);
    }
  }, [open]);

  // Handle closing the chatbot
  const handleClose = () => {
    setIsOpen(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('chatbot-closed', 'true');
    }
  };

  // Handle opening the chatbot
  const handleOpen = () => {
    setIsOpen(true);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('chatbot-closed');
    }
  };

  // Let other parts of the page (like the hero's ask box) open the chat,
  // optionally with a question to send straight away.
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  useEffect(() => {
    const openFromEvent = (event: Event) => {
      setIsOpen(true);
      sessionStorage.removeItem("chatbot-closed");
      const question = (event as CustomEvent<{ question?: string }>).detail?.question;
      if (question && question.trim()) {
        setPendingQuestion(question.trim());
      }
    };
    window.addEventListener("open-chatbot", openFromEvent);
    return () => window.removeEventListener("open-chatbot", openFromEvent);
  }, []);

  // Hide the floating launcher while the hero's own ask box is on screen,
  // so the two never overlap.
  const [heroAskVisible, setHeroAskVisible] = useState(false);
  useEffect(() => {
    const target = document.getElementById("hero-ask");
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setHeroAskVisible(entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Function to scroll to the bottom of the messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Prevent body scroll on mobile when chatbot is open
  useEffect(() => {
    if (isOpen && typeof window !== 'undefined') {
      const isMobile = window.innerWidth < 640; // sm breakpoint
      if (isMobile) {
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
      }
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [isOpen]);

  // Function to handle sending a message
  const handleSendMessage = async (text?: string) => {
    const question = (text ?? input).trim();
    if (!question || isLoading) return;

    // Add user message to the chat
    const userMessage = { role: "user" as const, content: question };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Call the local API route
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      // Add assistant message to the chat
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer },
      ]);
    } catch (error) {
      console.error("Error querying chatbot:", error);

      // Add error message
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I couldn't answer just now. Try again in a minute, or email Ayush at ayush01122004@gmail.com.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Send a question that arrived from elsewhere on the page
  useEffect(() => {
    if (pendingQuestion && !isLoading) {
      const question = pendingQuestion;
      setPendingQuestion(null);
      handleSendMessage(question);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingQuestion, isLoading]);

  // Handle Enter key press
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating chat button */}
      <div className="fixed bottom-4 right-4 z-50">
        {!isOpen && !heroAskVisible && (
          <Button
            onClick={handleOpen}
            aria-label="Open the AI assistant"
            size="lg"
            className="gap-3 pl-5 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.45)]"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-background" />
            Ask my assistant
          </Button>
        )}
      </div>

      {/* Chat window */}
      {isOpen && (
        <Card className="fixed bottom-0 right-0 left-0 sm:bottom-4 sm:right-4 sm:left-auto w-full sm:w-[24rem] h-[100dvh] sm:h-[34rem] z-50 border-0 bg-background shadow-[0_24px_70px_-20px_rgb(0_0_0/0.45)] flex flex-col sm:rounded-[1.5rem] rounded-none gap-0 py-0 overflow-hidden">
          <CardHeader className="px-5 py-4 flex flex-row items-center justify-between space-y-0 bg-foreground text-background">
            <CardTitle className="font-normal">
              <span className="display block text-xl font-semibold">Ask about Ayush</span>
              <span className="block text-sm text-background/65">Answers come from this site</span>
            </CardTitle>
            <Button
              variant="ghost"
              className="h-10 w-10 p-0 text-background hover:bg-background/10 hover:text-background"
              onClick={handleClose}
              aria-label="Close the AI assistant"
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>

          <ScrollArea className="flex-1 min-h-0 px-1">
            <CardContent className="space-y-4 px-3 py-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-[1.125rem] px-4 py-2.5 text-[15px] leading-relaxed ${
                      message.role === "user"
                        ? "bg-foreground text-background"
                        : "bg-muted"
                    }`}
                  >
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {message.content}
                    </ReactMarkdown>
                  </div>
                </div>
              ))}
              {messages.length === 1 && !isLoading && (
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => handleSendMessage(suggestion)}
                      className="rounded-full border border-foreground/20 px-3.5 py-2 text-left text-sm text-muted-foreground transition-colors duration-150 hover:border-foreground hover:text-foreground"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-[1.125rem] px-4 py-3 bg-muted" aria-label="Thinking">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </CardContent>
          </ScrollArea>

          <CardFooter className="p-3">
            <div className="flex w-full space-x-2">
              <Input
                placeholder="Ask about projects, stack or experience"
                aria-label="Your question"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                className="flex-1 rounded-full"
              />
              <Button
                size="icon"
                variant="signal"
                className="h-12 w-12 shrink-0"
                onClick={() => handleSendMessage()}
                aria-label="Send message"
                disabled={isLoading || !input.trim()}
              >
                <ArrowUp className="h-5 w-5" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      )}
    </>
  );
}
