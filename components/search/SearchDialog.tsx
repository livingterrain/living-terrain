"use client";

import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  useId,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useTerrainNavigation } from "@/components/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { buildSearchIndex } from "@/lib/content";
import type { SearchResult } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const typeLabels: Record<SearchResult["type"], string> = {
  essay: "Essay",
  book: "Map",
  question: "Question",
  "field-note": "Field note",
  theme: "Theme",
  quotation: "Quotation",
  observation: "Observation",
};

interface SearchDialogProps {
  /**
   * "map" — Map sky: dark glass and bond-language, not catalog UI.
   * "sanctuary" — Sanctuary chrome: trigger styled by `triggerClassName`,
   *   results navigate with the app router (no threshold veil).
   */
  variant?: "site" | "map" | "sanctuary";
  /** Overrides the default trigger styling (Sanctuary chrome supplies its own). */
  triggerClassName?: string;
}

const FOCUSABLE = 'input, button, a[href], [tabindex]:not([tabindex="-1"])';

export function SearchDialog({
  variant = "site",
  triggerClassName,
}: SearchDialogProps) {
  const isMap = variant === "map";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchResult[] | null>(null);
  const { navigate: terrainNavigate } = useTerrainNavigation();
  const router = useRouter();
  const navigate = useCallback(
    (href: string) => {
      if (variant === "sanctuary") router.push(href);
      else terrainNavigate(href);
    },
    [variant, router, terrainNavigate],
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const dialogId = useId();

  useEffect(() => setMounted(true), []);

  // Return focus to the trigger when the dialog closes.
  useEffect(() => {
    if (wasOpen.current && !open) triggerRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  const onPanelKeyDown = useCallback((e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const nodes = panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
    if (!nodes || nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  useEffect(() => {
    if (!open || index !== null) return;
    setIndex(buildSearchIndex());
  }, [open, index]);

  const searchIndex = index ?? [];

  const results = useMemo(
    () =>
      query.trim()
        ? searchIndex.filter(
            (item) =>
              item.title.toLowerCase().includes(query.toLowerCase()) ||
              item.excerpt.toLowerCase().includes(query.toLowerCase()),
          )
        : [],
    [query, searchIndex],
  );

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      setOpen((prev) => !prev);
    }
    if (e.key === "Escape") {
      setOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  function go(href: string) {
    setOpen(false);
    setQuery("");
    navigate(href);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        className={
          triggerClassName ??
          (isMap
            ? "font-heading text-[0.75rem] tracking-[0.06em] text-ivory/42 transition-colors duration-700 hover:text-ivory/68 active:text-ivory/80"
            : "type-meta text-charcoal-muted transition-colors duration-500 hover:text-forest active:text-forest/80")
        }
        aria-label={
          isMap ? "Trace a thread through the terrain" : "Search the terrain"
        }
      >
        {isMap ? "Trace" : "Search"}
      </button>

      {mounted &&
        createPortal(
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.45, 0.05, 0.55, 0.95] }}
              className={
                isMap
                  ? "fixed inset-0 z-50 bg-[#040608]/72 backdrop-blur-[2px]"
                  : "fixed inset-0 z-50 bg-charcoal/[0.06]"
              }
              onClick={() => setOpen(false)}
            />
            <motion.div
              ref={panelRef}
              id={dialogId}
              role="dialog"
              aria-modal="true"
              aria-label="Search the terrain"
              onKeyDown={onPanelKeyDown}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.45, 0.05, 0.55, 0.95] }}
              className="fixed z-50 w-[calc(100%-2rem)] max-w-lg left-1/2 -translate-x-1/2"
              style={{
                top: "max(1.25rem, env(safe-area-inset-top))",
              }}
            >
              <div
                className={
                  isMap
                    ? "border border-ivory/12 bg-[color-mix(in_srgb,#06080c_94%,transparent)] shadow-[0_16px_48px_rgba(0,0,0,0.5)] backdrop-blur-md"
                    : "border border-ivory/12 bg-[color-mix(in_srgb,#0a0c10_96%,transparent)] shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-md"
                }
              >
                <div
                  className={
                    isMap
                      ? "border-b border-ivory/10 px-5"
                      : "border-b border-ivory/10 px-5"
                  }
                >
                  <input
                    autoFocus
                    type="text"
                    inputMode="search"
                    enterKeyHint="search"
                    aria-label="Search the terrain"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && results[0]) go(results[0].href);
                    }}
                    placeholder={
                      isMap
                        ? "Name what you are looking for…"
                        : "Search the terrain"
                    }
                    className={
                      isMap
                        ? "w-full bg-transparent py-5 font-body text-sm text-ivory/78 placeholder:text-ivory/28 focus:outline-none"
                        : "w-full bg-transparent py-5 font-body text-sm text-ivory/78 placeholder:text-ivory/28 focus:outline-none"
                    }
                  />
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {query.trim() && results.length === 0 && (
                    <p
                      className={
                        isMap
                          ? "px-5 py-8 text-sm italic text-ivory/36"
                          : "px-5 py-8 text-sm italic text-ivory/36"
                      }
                    >
                      {isMap
                        ? "No thread found — try a nearby word."
                        : "Nothing found — try another word."}
                    </p>
                  )}
                  {results.map((result) => (
                    <button
                      type="button"
                      key={result.id}
                      onClick={() => go(result.href)}
                      className={cn(
                        "w-full px-5 py-4 text-left touch-manipulation min-h-[3.25rem]",
                        isMap
                          ? "border-b border-ivory/8 transition-colors duration-500 hover:bg-ivory/[0.04] active:bg-ivory/[0.06]"
                          : "border-b border-ivory/8 transition-colors duration-500 hover:bg-ivory/[0.04] active:bg-ivory/[0.06]",
                      )}
                    >
                      {!isMap && (
                        <p className="font-body text-[0.625rem] uppercase tracking-[0.16em] text-ivory/40">
                          {typeLabels[result.type]}
                        </p>
                      )}
                      <p
                        className={cn(
                          "font-heading text-base text-ivory/76",
                          !isMap && "mt-1.5",
                        )}
                      >
                        {result.title}
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed italic text-ivory/36">
                        {result.excerpt}
                      </p>
                    </button>
                  ))}
                  {!query.trim() && (
                    <p className="px-5 py-8 text-sm italic leading-relaxed text-ivory/32">
                      {isMap
                        ? "Essays, maps, questions, field notes — trace a bond."
                        : "Essays, maps, questions, field notes."}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
