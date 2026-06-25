// src/components/mascot/MascotArt.tsx
// Mascotte = image fournie (public/mascot.jpg). Rendue en pastille ronde :
// le fond cyan de la photo devient un badge net, propre à toute taille.
// La taille/positionnement vient de `className` (h/w passés par l'appelant).

export default function MascotArt({
  className,
  title = "Assistant",
}: {
  className?: string;
  title?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/mascot.jpg"
      alt={title}
      draggable={false}
      className={`rounded-full object-cover ${className ?? ""}`}
    />
  );
}
