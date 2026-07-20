// src/components/mascot/MascotArt.tsx
// Mascotte = bot animé pur CSS (aucune image, aucun JS de rendu). Rendu dans une
// pastille ronde sombre → lit comme un badge net à toute taille (échelle via
// container queries cqmin, net de 40px à 200px).
//
// Le regard suit le curseur : les yeux se décalent vers sa position (regard) et
// reçoivent un léger élan dans le sens du mouvement (vélocité) qui retombe au
// repos. Le clignement vit sur ::before/::after, le suivi sur le conteneur
// .mascot-bot__eyes → aucune collision de transform. Piloté par un seul
// pointermove global + rAF, sans re-render React. Respecte prefers-reduced-motion.
"use client";

import { useEffect, useRef } from "react";

// Amplitudes max du regard (% de la boîte des yeux) et de l'élan.
const GAZE_X = 22;
const GAZE_Y = 30;
const KICK = 10;

export default function MascotArt({
  className,
  title = "Assistant",
}: {
  className?: string;
  title?: string;
}) {
  const eyesRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const eyes = eyesRef.current;
    if (!eyes) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    // Cibles (regard vers curseur) + élan (sens du mouvement), lissés en rAF.
    let tx = 0,
      ty = 0, // cible regard
      kx = 0,
      ky = 0, // élan courant
      cx = 0,
      cy = 0, // valeurs affichées (lissées)
      lastX = 0,
      lastY = 0,
      raf = 0;

    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

    const onMove = (e: PointerEvent) => {
      const r = eyes.getBoundingClientRect();
      const ecx = r.left + r.width / 2;
      const ecy = r.top + r.height / 2;
      // Regard : direction curseur→yeux, normalisée sur ~un tiers d'écran.
      tx = clamp(((e.clientX - ecx) / (window.innerWidth / 3)) * GAZE_X, GAZE_X);
      ty = clamp(
        ((e.clientY - ecy) / (window.innerHeight / 3)) * GAZE_Y,
        GAZE_Y,
      );
      // Élan : sens du déplacement depuis le dernier event.
      kx = clamp(kx + (e.clientX - lastX) * 0.4, KICK);
      ky = clamp(ky + (e.clientY - lastY) * 0.4, KICK);
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const tick = () => {
      // Lissage vers la cible ; l'élan retombe vers 0.
      cx += (tx + kx - cx) * 0.18;
      cy += (ty + ky - cy) * 0.18;
      kx *= 0.85;
      ky *= 0.85;
      eyes.style.setProperty("--ex", `${cx.toFixed(2)}%`);
      eyes.style.setProperty("--ey", `${cy.toFixed(2)}%`);
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      role="img"
      aria-label={title}
      className={`mascot-bot grid place-items-center overflow-hidden rounded-full ${className ?? ""}`}
    >
      <div className="mascot-bot__head">
        <div className="mascot-bot__face">
          <span ref={eyesRef} className="mascot-bot__eyes" />
          <span className="mascot-bot__mouth" />
        </div>
      </div>
    </div>
  );
}
