"use client";

import { ContactForm } from "./contact-form";

const EMAIL = "ayush01122004@gmail.com";

const channels = [
  { label: "+91 7352677279", href: "tel:+917352677279" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ayush-ba444b257" },
  { label: "GitHub", href: "https://github.com/AyushIIITU" },
];

export function ContactSection() {
  return (
    <section id="contact" className="bg-primary text-primary-foreground">
      <div className="wrap grid gap-14 py-24 lg:grid-cols-12 lg:gap-12 lg:py-32">
        <div className="lg:col-span-7">
          <h2 className="display text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.95]">
            Write to me
          </h2>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed">
            For a role, a question about my work, or something you&apos;d like to build together.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="display mt-10 inline-block break-all text-[clamp(1.6rem,3.6vw,3.25rem)] font-semibold leading-tight underline decoration-2 underline-offset-[10px] transition-opacity duration-150 hover:opacity-75"
          >
            {EMAIL}
          </a>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg font-medium">
            {channels.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-11 items-center underline decoration-primary-foreground/35 decoration-2 underline-offset-[6px] transition-colors duration-150 hover:decoration-primary-foreground sm:min-h-0"
                >
                  {label}
                  {href.startsWith("http") ? " ↗" : ""}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[1.5rem] bg-background p-6 text-foreground sm:p-8 lg:col-span-5">
          <h3 className="display text-2xl font-semibold">Or send a message here</h3>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
