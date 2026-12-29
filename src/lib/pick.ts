"use client";

import { useSyncExternalStore } from "react";
import type { ServiceId } from "@/data/content";

/** Lựa chọn của ba mẹ (loại buổi chụp, concept thích) đi theo từ gallery, bảng giá xuống form. */
type Pick = { service: ServiceId; concepts: string[] };

const initial: Pick = { service: "newborn", concepts: [] };
let state = initial;
const listeners = new Set<() => void>();
const set = (next: Partial<Pick>) => {
  state = { ...state, ...next };
  listeners.forEach((f) => f());
};
const subscribe = (f: () => void) => {
  listeners.add(f);
  return () => void listeners.delete(f);
};

export const usePick = () => useSyncExternalStore(subscribe, () => state, () => initial);
export const chooseService = (service: ServiceId) => set({ service });
/** Chọn hoặc bỏ một concept. Chọn concept thì loại buổi chụp đổi theo. keep: đã chọn thì giữ nguyên. */
export const toggleConcept = (id: string, service?: ServiceId, keep = false) => {
  const has = state.concepts.includes(id);
  if (has && keep) return;
  set({ concepts: has ? state.concepts.filter((c) => c !== id) : [...state.concepts, id], ...(!has && service && { service }) });
};
