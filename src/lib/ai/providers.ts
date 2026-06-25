// src/lib/ai/providers.ts
// Registre des fournisseurs LLM. Exécuté CÔTÉ SERVEUR uniquement
// (les clés viennent de process.env, jamais exposées au client).

export type AiProvider =
  | "claude"
  | "gemini"
  | "deepseek"
  | "nvidia"
  | "ollama";

export interface ProviderConfig {
  label: string;
  envKey: string;
  defaultModel: string;
  keyless?: boolean; // true = aucune clé API requise (ex: Ollama local)
  call: (
    key: string,
    model: string,
    system: string,
    prompt: string,
  ) => Promise<string>;
}

const MAX_TOKENS = 1024;

// Échantillonnage volontairement bas : sortie plus déterministe, moins de
// fautes de grammaire et de divagations (crucial pour les petits modèles locaux).
const TEMPERATURE = 0.3;
const TOP_P = 0.9;

// ── Style OpenAI (DeepSeek, NVIDIA, Ollama) ──
async function openAiStyle(
  url: string,
  key: string,
  model: string,
  system: string,
  prompt: string,
  opts: Record<string, unknown> = {},
): Promise<string> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: MAX_TOKENS,
      temperature: TEMPERATURE,
      top_p: TOP_P,
      ...opts,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
    }),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() ?? "";
}

export const PROVIDERS: Record<AiProvider, ProviderConfig> = {
  claude: {
    label: "Claude (Anthropic)",
    envKey: "ANTHROPIC_API_KEY",
    defaultModel: "claude-sonnet-4-6",
    call: async (key, model, system, prompt) => {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": key,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model,
          max_tokens: MAX_TOKENS,
          temperature: TEMPERATURE,
          system,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
      const data = await res.json();
      return (data.content?.[0]?.text ?? "").trim();
    },
  },
  gemini: {
    label: "Gemini (Google)",
    envKey: "GEMINI_API_KEY",
    defaultModel: "gemini-3.5-flash",
    call: async (key, model, system, prompt) => {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: TEMPERATURE, topP: TOP_P },
        }),
      });
      if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
      const data = await res.json();
      return (
        data.candidates?.[0]?.content?.parts
          ?.map((p: { text?: string }) => p.text ?? "")
          .join("")
          .trim() ?? ""
      );
    },
  },
  deepseek: {
    label: "DeepSeek",
    envKey: "DEEPSEEK_API_KEY",
    defaultModel: "deepseek-chat",
    call: (key, model, system, prompt) =>
      openAiStyle(
        "https://api.deepseek.com/chat/completions",
        key,
        model,
        system,
        prompt,
      ),
  },
  nvidia: {
    label: "NVIDIA NIM",
    envKey: "NVIDIA_API_KEY",
    defaultModel: "meta/llama-3.1-70b-instruct",
    call: (key, model, system, prompt) =>
      openAiStyle(
        "https://integrate.api.nvidia.com/v1/chat/completions",
        key,
        model,
        system,
        prompt,
      ),
  },
  ollama: {
    label: "Ollama (local)",
    envKey: "OLLAMA_BASE_URL",
    defaultModel: "qwen2.5:3b-instruct",
    keyless: true, // serveur local, pas de clé
    call: (_key, model, system, prompt) => {
      const base = process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434";
      // Endpoint OpenAI-compatible d'Ollama ; le Bearer est ignoré par Ollama.
      return openAiStyle(
        `${base.replace(/\/$/, "")}/v1/chat/completions`,
        "ollama",
        model,
        system,
        prompt,
        // Petit modèle local : on resserre encore l'échantillonnage et on
        // pénalise les répétitions pour limiter fautes et phrases qui tournent.
        { temperature: 0.2, frequency_penalty: 0.3 },
      );
    },
  },
};

export const PROVIDER_LIST = Object.entries(PROVIDERS).map(([id, c]) => ({
  id: id as AiProvider,
  label: c.label,
  envKey: c.envKey,
}));
