import { NextRequest, NextResponse } from "next/server";
import { FaissStore } from "@langchain/community/vectorstores/faiss";
import { HuggingFaceInferenceEmbeddings } from "@langchain/community/embeddings/hf";
import path from "path";

// Initialize HuggingFace embedding model
// Note: For public models, can work without API key (with rate limits)
const embeddingModel = new HuggingFaceInferenceEmbeddings({
  apiKey: process.env.HUGGINGFACE_API_KEY || undefined,
  model: "sentence-transformers/all-MiniLM-L6-v2",
});

// Load vector store
let vectorStore: FaissStore | null = null;

async function getVectorStore() {
  if (!vectorStore) {
    const indexPath = path.resolve(process.cwd(), "app/api/faiss_index");
    vectorStore = await FaissStore.load(indexPath, embeddingModel);
  }
  return vectorStore;
}

const SYSTEM_PROMPT =
  "You are Ayush's portfolio assistant. Your role is to answer questions about Ayush's professional background, skills, projects, and experience based strictly on the provided context. Only provide information that is present in the context. If a question is outside the scope of Ayush's portfolio or cannot be answered from the context, politely redirect the user to ask about Ayush's work, skills, or projects. Be concise and professional.";

function buildPrompt(question: string, context: string) {
  return `Use the following context to answer the question. If you don't know the answer based on the context, say so politely.

Context: ${context}

Question: ${question}

Answer:`;
}

type ChatProvider = {
  name: string;
  url: string;
  apiKey: string;
  model: string;
  headers?: Record<string, string>;
};

// OpenRouter is used first when OPENROUTER_API_KEY is set. Its default model,
// "openrouter/free", routes each request to one of OpenRouter's free models,
// so a free API key is all that's needed. Set OPENROUTER_MODEL to pin a model,
// e.g. "meta-llama/llama-3.3-70b-instruct:free".
// Perplexity stays as a fallback when PERPLEXITY_API_KEY is set.
function getProviders(): ChatProvider[] {
  const providers: ChatProvider[] = [];

  if (process.env.OPENROUTER_API_KEY) {
    providers.push({
      name: "OpenRouter",
      url: "https://openrouter.ai/api/v1/chat/completions",
      apiKey: process.env.OPENROUTER_API_KEY,
      model: process.env.OPENROUTER_MODEL || "openrouter/free",
      headers: {
        "HTTP-Referer":
          process.env.NEXT_PUBLIC_SITE_URL ||
          "https://portfolio-ayushiiitus-projects.vercel.app",
        "X-OpenRouter-Title": "Ayush Portfolio Assistant",
      },
    });
  }

  if (process.env.PERPLEXITY_API_KEY) {
    providers.push({
      name: "Perplexity",
      url: "https://api.perplexity.ai/chat/completions",
      apiKey: process.env.PERPLEXITY_API_KEY,
      model: process.env.PERPLEXITY_MODEL || "sonar-pro",
    });
  }

  return providers;
}

async function queryProvider(provider: ChatProvider, question: string, context: string) {
  const response = await fetch(provider.url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${provider.apiKey}`,
      ...provider.headers,
    },
    body: JSON.stringify({
      model: provider.model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildPrompt(question, context) },
      ],
      temperature: 0.2,
      max_tokens: 500,
    }),
  });

  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`${provider.name} API error: ${response.status} - ${errorData}`);
  }

  const data = await response.json();
  const content: unknown = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) {
    throw new Error(`${provider.name} returned an empty answer`);
  }
  return content.trim();
}

// Tries each configured provider in order and returns the first answer.
async function generateAnswer(question: string, context: string) {
  const providers = getProviders();
  if (providers.length === 0) {
    throw new Error(
      "No LLM API key is set. Add OPENROUTER_API_KEY (free at openrouter.ai) or PERPLEXITY_API_KEY to your environment variables."
    );
  }

  const errors: string[] = [];
  for (const provider of providers) {
    try {
      return await queryProvider(provider, question, context);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(message);
      errors.push(message);
    }
  }
  throw new Error(errors.join(" | "));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question } = body;

    if (!question) {
      return NextResponse.json(
        { error: "Question is required" },
        { status: 400 }
      );
    }

    // Load vector store and retrieve relevant documents
    const store = await getVectorStore();
    const retrievedDocs = await store.similaritySearch(question,9);
    
    // Combine document content as context
    const context = retrievedDocs
      .map((doc) => doc.pageContent)
      .join("\n\n");

    // Generate the answer with the first available LLM provider
    const answer = await generateAnswer(question, context);

    return NextResponse.json({ answer });
  } catch (error: unknown) {
    console.error("Error in chatbot API:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to process question";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
