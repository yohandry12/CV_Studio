// src/components/mascot/MascotGuide.tsx
// Mascotte-guide animée, montée au layout (présente sur tout le site, éditeur
// compris).
//
// Déplacement (traversée immersive → coin) : piloté par transitions CSS sur le
// conteneur (fiable, GPU). Gestes « vivants » (flottement + salut de la main) :
// pilotés par anime.js sur l'avatar interne.
//
// Au 1er chargement de la session : entre par la gauche → traverse jusqu'au
// centre (zoom) → fait coucou + bulle → repart se loger dans le coin bas-droit.
// Ensuite elle « vit » en permanence (flotte, fait des gestes). Clic → /chat.
// L'intro ne joue qu'une fois par session. Respecte prefers-reduced-motion.
"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import anime from "animejs";
import MascotArt from "./MascotArt";
import ChatPanel from "./ChatPanel";

type Phase = "enter" | "center" | "dock";
const SEEN_KEY = "mascotIntroSeen";

const POS: Record<Phase, CSSProperties> = {
  enter: { left: "-12%", top: "46%", transform: "translate(-50%,-50%) scale(.55) rotate(-8deg)", opacity: 0 },
  center: { left: "50%", top: "40%", transform: "translate(-50%,-50%) scale(1.35)", opacity: 1 },
  dock: { left: "calc(100% - 60px)", top: "calc(100% - 60px)", transform: "translate(-50%,-50%) scale(.62)", opacity: 1 },
};

export default function MascotGuide() {
  const pathname = usePathname();
  const armRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("enter");
  const [docked, setDocked] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // ── Gestes anime.js sur l'avatar ──
  const wave = () => {
    if (armRef.current)
      anime({
        targets: armRef.current,
        rotate: [0, -14, 11, -7, 0],
        duration: 950,
        easing: "easeInOutSine",
      });
  };

  useEffect(() => {
    const arm = armRef.current;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const seen = sessionStorage.getItem(SEEN_KEY) === "1";
    const add = (fn: () => void, ms: number) =>
      timers.current.push(setTimeout(fn, ms));

    // Vie permanente : flottement doux + salut périodique.
    let waveTimer: ReturnType<typeof setInterval> | undefined;
    const startIdle = () => {
      if (arm)
        anime({
          targets: arm,
          translateY: [0, -8],
          direction: "alternate",
          loop: true,
          duration: 1600,
          easing: "easeInOutSine",
        });
      waveTimer = setInterval(wave, 6500);
    };

    if (seen || reduce) {
      setPhase("dock");
      setDocked(true);
      startIdle();
    } else {
      add(() => setPhase("center"), 150); // traverse vers le centre
      add(() => {
        setBubble(true);
        wave();
      }, 1700);
      add(wave, 2900);
      add(() => setBubble(false), 4300);
      add(() => setPhase("dock"), 4500); // repart dans le coin
      add(() => {
        setDocked(true);
        sessionStorage.setItem(SEEN_KEY, "1");
        startIdle();
      }, 5700);
    }

    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      if (waveTimer) clearInterval(waveTimer);
      if (arm) anime.remove(arm);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pas de mascotte sur la page de chat plein écran (legacy).
  if (pathname === "/chat") return null;

  return (
    <>
      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
      <div
        onClick={() => docked && setChatOpen((o) => !o)}
        className="fixed z-[60] select-none"
      style={{
        width: 96,
        height: 96,
        marginLeft: -48,
        marginTop: -48,
        pointerEvents: docked ? "auto" : "none",
        cursor: docked ? "pointer" : "default",
        transition:
          "left 1100ms cubic-bezier(.34,1.4,.5,1), top 1100ms cubic-bezier(.34,1.4,.5,1), transform 1100ms cubic-bezier(.34,1.4,.5,1), opacity 600ms ease",
        ...POS[phase],
      }}
    >
      {/* Bulle de salutation (phase centre) */}
      {bubble && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-3.5 py-2 text-sm font-medium text-[#123fd6] shadow-lg ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-300">
          Salut&nbsp;👋 Besoin d&apos;un coup de main pour ton CV&nbsp;?
          <span className="absolute -bottom-1 left-1/2 -ml-1 h-2 w-2 rotate-45 bg-white" />
        </div>
      )}

      {/* Avatar — porte les gestes anime.js (flottement / salut) */}
      <div
        ref={armRef}
        className="h-full w-full drop-shadow-xl"
        style={{ willChange: "transform" }}
      >
        <MascotArt className="h-full w-full ring-2 ring-white/70" />
      </div>

        {/* Infobulle quand logée */}
        {docked && !chatOpen && (
          <div className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#123fd6] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-200 hover:opacity-100">
            Discuter avec l&apos;assistant
          </div>
        )}
      </div>
    </>
  );
}
