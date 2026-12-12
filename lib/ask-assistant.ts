/**
 * Opens the chat assistant from anywhere on the page. When a question is
 * given, the assistant sends it straight away.
 */
export function askAssistant(question?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("open-chatbot", { detail: { question } }));
}
