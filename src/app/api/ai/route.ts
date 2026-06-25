// src/app/api/ai/route.ts
// Pont serveur vers les LLM. Les clés restent côté serveur (process.env) :
// elles ne transitent jamais par le navigateur. Cette route est protégée
// contre l'abus (proxy LLM ouvert) : même origine, tailles bornées, débit limité.
import { NextRequest } from "next/server";
import { PROVIDERS, type AiProvider } from "../../../lib/ai/providers";

export const runtime = "nodejs";

// Bornes anti-abus (évitent l'explosion de coûts via gros prompts).
const MAX_PROMPT = 12_000;
const MAX_SYSTEM = 4_000;
const MAX_MODEL = 100;

// Limiteur de débit best-effort en mémoire (par IP). Suffisant pour une
// instance unique ; pour un déploiement multi-instances, utiliser un store
// partagé (Redis/Upstash) ou le rate limiting de la plateforme.
const RL_WINDOW_MS = 60_000;
const RL_MAX = 15;
const hits = new Map<string, number[]>();

function clientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < RL_WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear(); // garde-fou mémoire
  return arr.length > RL_MAX;
}

// N'autorise que les appels venant de la même origine (bloque l'usage de la
// route comme passerelle LLM gratuite depuis un autre site / script).
function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // requêtes same-origin sans header Origin (rare)
  const host = req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req))
    return Response.json({ error: "Origine non autorisée." }, { status: 403 });

  if (rateLimited(clientIp(req)))
    return Response.json(
      { error: "Trop de requêtes. Réessaie dans une minute." },
      { status: 429 },
    );

  let body: {
    provider?: AiProvider;
    system?: string;
    prompt?: string;
    model?: string;
  };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  const { provider, system = "", prompt, model } = body;
  if (!provider || !PROVIDERS[provider])
    return Response.json({ error: "Fournisseur inconnu." }, { status: 400 });
  if (!prompt || !prompt.trim())
    return Response.json({ error: "Prompt vide." }, { status: 400 });
  if (
    prompt.length > MAX_PROMPT ||
    system.length > MAX_SYSTEM ||
    (model && model.length > MAX_MODEL)
  )
    return Response.json({ error: "Contenu trop volumineux." }, { status: 413 });

  const cfg = PROVIDERS[provider];
  const key = process.env[cfg.envKey];
  if (!key && !cfg.keyless)
    return Response.json(
      { error: `Clé API absente : définis ${cfg.envKey} dans .env.local.` },
      { status: 400 },
    );

  try {
    const text = await cfg.call(
      key || "",
      model || cfg.defaultModel,
      system,
      prompt,
    );
    return Response.json({ text });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Erreur du fournisseur IA." },
      { status: 502 },
    );
  }
}
