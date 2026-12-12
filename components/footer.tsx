export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="wrap flex flex-col gap-2 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
      <p>© {currentYear} Ayush</p>
      <p>Built with Next.js. The assistant answers with RAG over this site.</p>
    </footer>
  );
}
