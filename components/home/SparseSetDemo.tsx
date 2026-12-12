"use client";

import { useState, useId, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Plus, Minus, RotateCcw } from "lucide-react";

// ─── sparse set logic ───────────────────────────────────────────────────────
const SPARSE_SIZE = 10; // slots 0-9
const SENTINEL = -1;

interface SparseSetState {
  sparse: number[];  // sparse[entityId] = dense index, or SENTINEL
  dense:  number[];  // dense[i] = entityId
  nextId: number;    // next entity id to assign
}

function initialState(): SparseSetState {
  return {
    sparse:  Array(SPARSE_SIZE).fill(SENTINEL),
    dense:   [],
    nextId:  0,
  };
}

function addEntity(s: SparseSetState): { next: SparseSetState; added: number } | null {
  if (s.dense.length >= SPARSE_SIZE) return null;
  // find the lowest free id in [0, SPARSE_SIZE)
  let id = s.nextId % SPARSE_SIZE;
  let attempts = 0;
  while (s.sparse[id] !== SENTINEL && attempts < SPARSE_SIZE) {
    id = (id + 1) % SPARSE_SIZE;
    attempts++;
  }
  if (s.sparse[id] !== SENTINEL) return null;
  const denseIdx = s.dense.length;
  const nextSparse = [...s.sparse];
  nextSparse[id] = denseIdx;
  return {
    next: { sparse: nextSparse, dense: [...s.dense, id], nextId: id + 1 },
    added: id,
  };
}

function removeEntity(s: SparseSetState, entityId: number): SparseSetState | null {
  const denseIdx = s.sparse[entityId];
  if (denseIdx === SENTINEL) return null;
  const lastEntity = s.dense[s.dense.length - 1];
  // swap-and-pop
  const nextDense = [...s.dense];
  nextDense[denseIdx] = lastEntity;
  nextDense.pop();
  const nextSparse = [...s.sparse];
  nextSparse[lastEntity] = denseIdx;
  nextSparse[entityId]   = SENTINEL;
  return { ...s, sparse: nextSparse, dense: nextDense };
}

// ─── component ──────────────────────────────────────────────────────────────
/** Mixes a CSS colour with transparency, e.g. tint("var(--nova-c0)", 33). */
const tint = (color: string, pct: number) => `color-mix(in srgb, ${color} ${pct}%, transparent)`;

// Theme-aware: --nova-c0..9 are darker in light mode (see globals.css).
const CELL_COLORS: Record<number, string> = {
  0: "var(--nova-c0)", 1: "var(--nova-c1)", 2: "var(--nova-c2)",
  3: "var(--nova-c3)", 4: "var(--nova-c4)", 5: "var(--nova-c5)",
  6: "var(--nova-c6)", 7: "var(--nova-c7)", 8: "var(--nova-c8)", 9: "var(--nova-c9)",
};

export function SparseSetDemo() {
  const [state, setState] = useState<SparseSetState>(initialState);
  const [lastAction, setLastAction] = useState<string>("Add an entity to begin.");
  const liveId = useId();
  const reduced = useReducedMotion();

  const handleAdd = useCallback(() => {
    const result = addEntity(state);
    if (!result) { setLastAction("Sparse array is full (10 slots)."); return; }
    setState(result.next);
    setLastAction(`Added entity ${result.added} → dense[${result.next.dense.length - 1}].`);
  }, [state]);

  const handleRemove = useCallback(() => {
    if (state.dense.length === 0) { setLastAction("No entities to remove."); return; }
    // remove the last-added (highest dense index)
    const target = state.dense[state.dense.length - 1];
    const next = removeEntity(state, target);
    if (!next) return;
    setState(next);
    setLastAction(
      `Removed entity ${target} via swap-and-pop. Dense array now has ${next.dense.length} elements.`
    );
  }, [state]);

  const handleReset = useCallback(() => {
    setState(initialState());
    setLastAction("Reset. Add an entity to begin.");
  }, []);

  const transition = reduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 400, damping: 30 };

  return (
    <figure className="rounded-xl border border-border bg-surface-1 overflow-hidden">
      {/* Controls */}
      <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-5 py-3">
        <button
          onClick={handleAdd}
          className="flex items-center gap-1.5 rounded border border-accent/30 bg-accent/8 px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Plus size={12} aria-hidden="true" /> Add entity
        </button>
        <button
          onClick={handleRemove}
          disabled={state.dense.length === 0}
          className="flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs font-medium text-text-muted transition-colors hover:border-accent/30 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Minus size={12} aria-hidden="true" /> Remove last
        </button>
        <button
          onClick={handleReset}
          className="ml-auto flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs text-text-subtle transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <RotateCcw size={11} aria-hidden="true" /> Reset
        </button>
      </div>

      <div className="p-5 space-y-5 font-mono text-[11px]">
        {/* Sparse array */}
        <div>
          <p className="mb-2 text-[10px] uppercase tracking-widest text-text-subtle">
            Sparse array <span className="text-text-subtle">(indexed by entity id)</span>
          </p>
          <div className="flex flex-wrap gap-1">
            {state.sparse.map((val, id) => {
              const occupied = val !== SENTINEL;
              return (
                <motion.div
                  key={id}
                  layout
                  transition={transition}
                  className="flex h-9 w-9 flex-col items-center justify-center rounded-sm border text-center"
                  style={{
                    borderColor: occupied
                      ? tint(CELL_COLORS[id], 33)
                      : "var(--nova-border)",
                    background: occupied
                      ? tint(CELL_COLORS[id], 7)
                      : "var(--nova-border-subtle)",
                  }}
                >
                  <span className="text-[8px] text-text-subtle">{id}</span>
                  <span style={{ color: occupied ? CELL_COLORS[id] : "var(--nova-text-subtle)", fontSize: "9px" }}>
                    {occupied ? val : "—"}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Dense array */}
        <div>
          <p className="mb-2 text-[10px] uppercase tracking-widest text-text-subtle">
            Dense array <span className="text-text-subtle">(contiguous component data)</span>
          </p>
          <div className="flex flex-wrap gap-1 min-h-[36px]">
            <AnimatePresence mode="popLayout">
              {state.dense.length === 0 ? (
                <motion.span
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-text-subtle italic text-[10px] self-center"
                >
                  empty
                </motion.span>
              ) : (
                state.dense.map((entityId, denseIdx) => (
                  <motion.div
                    key={`dense-${entityId}`}
                    layout
                    initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0, scale: 0.8 }}
                    transition={transition}
                    className="flex h-9 min-w-[52px] flex-col items-center justify-center rounded-sm border px-2"
                    style={{
                      borderColor: tint(CELL_COLORS[entityId], 33),
                      background:  tint(CELL_COLORS[entityId], 7),
                    }}
                  >
                    <span className="text-[8px] text-text-subtle">[{denseIdx}]</span>
                    <span style={{ color: CELL_COLORS[entityId], fontSize: "9px" }}>
                      E{entityId}
                    </span>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
          {state.dense.length > 0 && (
            <p className="mt-1.5 text-[9px] text-accent/50 uppercase tracking-widest text-center">
              ← contiguous in memory →
            </p>
          )}
        </div>

        {/* Page boundary visual — 4 slots per page */}
        {state.dense.length > 0 && (
          <div>
            <p className="mb-2 text-[10px] uppercase tracking-widest text-text-subtle">
              Pages <span className="text-text-subtle">(4 slots each)</span>
            </p>
            <div className="flex gap-1">
              {[0, 1].map((page) => {
                const pageEntities = state.dense.slice(page * 4, page * 4 + 4);
                return (
                  <div key={page} className="flex-1 rounded-sm border border-dashed border-border p-1.5">
                    <div className="text-[8px] text-text-subtle mb-1">page {page}</div>
                    <div className="flex gap-1 flex-wrap">
                      {pageEntities.map((eid, i) => (
                        <div
                          key={i}
                          className="h-5 w-5 rounded-sm flex items-center justify-center text-[7px]"
                          style={{ background: tint(CELL_COLORS[eid], 12), color: CELL_COLORS[eid] }}
                        >
                          E{eid}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Aria live region */}
      <div
        id={liveId}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {lastAction}
      </div>

      {/* Caption */}
      <figcaption className="border-t border-border bg-surface-2 px-5 py-3 text-[10px] text-text-subtle">
        Simplified model of Nova&apos;s sparse sets. The engine pages the sparse array in blocks of 1024.
      </figcaption>
    </figure>
  );
}
