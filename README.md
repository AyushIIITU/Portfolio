# ⚡️ Ayush · AI Engineer Portfolio

My personal portfolio, built with **Next.js** and **TypeScript**, with a RAG chatbot that answers questions about my work.

🚀 **Live Demo:** [https://portfolio-ayushiiitus-projects.vercel.app](https://portfolio-ayushiiitus-projects.vercel.app)

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Inferred from `components.json`)
- **Deployment:** [Vercel](https://vercel.com/)

## ✨ Features

- **Responsive Design:** Fully optimized for desktop, tablet, and mobile devices.
- **Modern UI/UX:** Clean aesthetics with accessible components.
- **Contact Form:** Integrated email functionality (via `mail` module).
- **Performance:** Optimized for speed and SEO using Next.js best practices.

## 📂 Project Structure

```bash
├── app/              # Next.js App Router pages and layouts
├── components/       # Reusable UI components
├── lib/              # Utility functions and libraries
├── mail/             # Email handling logic
├── public/           # Static assets (images, fonts, icons)
└── ...config files   # Configuration for Next.js, Tailwind, TypeScript, etc.
````

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

Ensure you have **Node.js** (v18 or higher) installed.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/AyushIIITU/Portfolio.git
    cd Portfolio
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  **Set up Environment Variables:**
    Copy `.env.example` to `.env.local` and fill in what you use. For the site chatbot, one free key is enough:

    ```env
    OPENROUTER_API_KEY=your-free-key   # from https://openrouter.ai/keys
    ```

    See [Chatbot setup](#-chatbot-setup) below for the other options.

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

5.  **Open the app:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 🤖 Chatbot setup

The "Ask my AI" assistant is a RAG chatbot: it searches the site's content in a FAISS index (`app/api/faiss_index`) with Hugging Face embeddings, then asks an LLM to answer from what it found.

| Variable | Needed? | What it does |
|---|---|---|
| `OPENROUTER_API_KEY` | Yes (or Perplexity) | Free key from [openrouter.ai/keys](https://openrouter.ai/keys). Uses OpenRouter's free models. |
| `OPENROUTER_MODEL` | No | Defaults to `openrouter/free`, which picks a free model for each request. Set a model id ending in `:free` to pin one. |
| `PERPLEXITY_API_KEY` | No | Used as a fallback if OpenRouter fails or isn't set. |
| `HUGGINGFACE_API_KEY` | No | Free token for the embeddings. Works without it, with lower rate limits. |

On OpenRouter's free tier, free models allow about 50 requests a day without credits, and free models can be slower or briefly unavailable. The chatbot falls back to Perplexity when that key is set.

**On Vercel:** open the project, go to **Settings → Environment Variables**, add `OPENROUTER_API_KEY` for Production (and Preview if you like), then redeploy.

**After changing the site's text:** run `npm run scrape` to rebuild the FAISS index so the chatbot answers from the new content, and commit the updated `app/api/faiss_index`.

## 🤝 Contributing

Contributions are welcome\! If you find a bug or want to add a feature:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/YourFeature`).
3.  Commit your changes (`git commit -m 'Add some feature'`).
4.  Push to the branch (`git push origin feature/YourFeature`).
5.  Open a Pull Request.

Built with ❤️ by [Ayush](https://github.com/AyushIIITU)


