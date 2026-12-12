"use client";

import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { ContactForm } from "./contact-form";
import { Section } from "./section";

const channels = [
  { icon: Mail, label: "ayush01122004@gmail.com", href: "mailto:ayush01122004@gmail.com" },
  { icon: Phone, label: "+91 7352677279", href: "tel:+917352677279" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/ayush-ba444b257" },
  { icon: Github, label: "GitHub", href: "https://github.com/AyushIIITU" },
];

export function ContactSection() {
  return (
    <Section
      id="contact"
      title="Contact"
      intro="Questions about my work, or something to build together? Write to me."
    >
      <div className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <ul className="space-y-4">
          {channels.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-3 rounded text-base underline-offset-4 hover:text-primary hover:underline"
              >
                <Icon className="h-5 w-5 text-muted-foreground" />
                <span className="break-all">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl border bg-card p-5 sm:p-7">
          <h3 className="text-lg font-semibold">Send a message</h3>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
