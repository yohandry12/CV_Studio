// src/components/layout/CvSwitcher.tsx — Sélecteur / gestion multi-CV.
"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Plus,
  Save,
  Copy,
  Trash2,
  Check,
  Pencil,
  FolderOpen,
} from "lucide-react";
import { useCvStore } from "../../store/useCvStore";

function timeAgo(ts: number): string {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "à l'instant";
  const m = Math.floor(s / 60);
  if (m < 60) return `il y a ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `il y a ${h} h`;
  const j = Math.floor(h / 24);
  return `il y a ${j} j`;
}

export default function CvSwitcher() {
  const {
    docs,
    activeId,
    loadCv,
    newCv,
    saveCv,
    deleteCv,
    renameCv,
    duplicateCv,
  } = useCvStore();
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const active = docs.find((d) => d.id === activeId);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const commitRename = (id: string) => {
    renameCv(id, draft);
    setEditingId(null);
  };

  const handleSave = () => {
    saveCv();
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-md text-xs font-medium text-ink-soft border border-line hover:bg-surface transition-colors max-w-[220px]"
        title="Mes CV"
      >
        <FolderOpen className="w-4 h-4 shrink-0 text-violet" />
        <span className="truncate">{active?.name || "Mon CV"}</span>
        <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-60" />
      </button>

      {open && (
        <div className="absolute left-0 mt-2 w-80 rounded-xl border border-line bg-paper shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="px-3 py-2 border-b border-line flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-warm">
              Mes CV ({docs.length})
            </span>
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-1 text-xs font-medium text-violet hover:bg-accent rounded px-1.5 py-1"
            >
              {saved ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              {saved ? "Enregistré" : "Enregistrer"}
            </button>
          </div>

          <ul className="max-h-72 overflow-y-auto py-1">
            {docs
              .slice()
              .sort((a, b) => b.updatedAt - a.updatedAt)
              .map((d) => {
                const isActive = d.id === activeId;
                return (
                  <li key={d.id}>
                    <div
                      className={`group flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-surface ${
                        isActive ? "bg-accent/60" : ""
                      }`}
                      onClick={() => {
                        if (editingId !== d.id) {
                          loadCv(d.id);
                          setOpen(false);
                        }
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0 bg-violet"
                        style={{ opacity: isActive ? 1 : 0 }}
                      />
                      <div className="flex-1 min-w-0">
                        {editingId === d.id ? (
                          <input
                            autoFocus
                            value={draft}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => setDraft(e.target.value)}
                            onBlur={() => commitRename(d.id)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") commitRename(d.id);
                              if (e.key === "Escape") setEditingId(null);
                            }}
                            className="w-full h-6 rounded border border-line bg-canvas px-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-violet"
                          />
                        ) : (
                          <>
                            <p className="truncate font-medium text-ink">
                              {d.name}
                            </p>
                            <p className="text-[10px] text-muted-warm">
                              {timeAgo(d.updatedAt)}
                            </p>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          title="Renommer"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingId(d.id);
                            setDraft(d.name);
                          }}
                          className="p-1 rounded text-ink-soft hover:text-violet hover:bg-accent"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          title="Dupliquer"
                          onClick={(e) => {
                            e.stopPropagation();
                            duplicateCv(d.id);
                            setOpen(false);
                          }}
                          className="p-1 rounded text-ink-soft hover:text-violet hover:bg-accent"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          title="Supprimer"
                          disabled={docs.length <= 1}
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteCv(d.id);
                          }}
                          className="p-1 rounded text-ink-soft hover:text-red-600 hover:bg-red-50 disabled:opacity-30 disabled:hover:bg-transparent"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
          </ul>

          <div className="border-t border-line p-2">
            <button
              onClick={() => {
                newCv();
                setOpen(false);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 h-9 rounded-md bg-ink text-paper text-xs font-medium hover:opacity-90"
            >
              <Plus className="w-4 h-4" /> Nouveau CV
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
