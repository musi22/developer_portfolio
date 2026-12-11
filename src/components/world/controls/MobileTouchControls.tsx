"use client";

import React from "react";
import type { ControlInput } from "@/lib/world/types";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Compass, MapPin, OctagonAlert, Route } from "lucide-react";

interface MobileTouchControlsProps {
  inputRef: React.MutableRefObject<ControlInput>;
  canInteract: boolean;
  activeZoneTitle?: string;
  onInteract: () => void;
  onToggleMap: () => void;
  onToggleTour: () => void;
}

export function MobileTouchControls({
  inputRef,
  canInteract,
  activeZoneTitle,
  onInteract,
  onToggleMap,
  onToggleTour,
}: MobileTouchControlsProps) {
  const setFlag = (key: keyof Pick<ControlInput, "forward" | "backward" | "left" | "right" | "brake">, value: boolean) => {
    inputRef.current[key] = value;
  };

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex items-end justify-between px-4 md:hidden"
      aria-label="Touch driving controls"
    >
      {/* Left: Steering + Reverse D-Pad */}
      <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-[#263244] bg-[#0B1018]/90 p-2 backdrop-blur-md">
        <button
          type="button"
          aria-label="Steer left"
          onPointerDown={() => setFlag("left", true)}
          onPointerUp={() => setFlag("left", false)}
          onPointerCancel={() => setFlag("left", false)}
          onPointerLeave={() => setFlag("left", false)}
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#263244] bg-[#111C2C] text-[#F8FAFC] active:bg-[#60A5FA] active:text-[#0B1018]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label="Steer right"
          onPointerDown={() => setFlag("right", true)}
          onPointerUp={() => setFlag("right", false)}
          onPointerCancel={() => setFlag("right", false)}
          onPointerLeave={() => setFlag("right", false)}
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#263244] bg-[#111C2C] text-[#F8FAFC] active:bg-[#60A5FA] active:text-[#0B1018]"
        >
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Center: Quick Actions (Map, Tour, Interact) */}
      <div className="pointer-events-auto flex flex-col items-center gap-2">
        {canInteract && (
          <button
            type="button"
            onClick={onInteract}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#4ADE80] px-4 py-2 text-xs font-semibold text-[#0B1018] shadow-lg"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open {activeZoneTitle || "Zone"}</span>
          </button>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMap}
            aria-label="Open world map"
            className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#263244] bg-[#0B1018]/90 px-3 text-xs font-medium text-[#F8FAFC]"
          >
            <Compass className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            <span>Map</span>
          </button>
          <button
            type="button"
            onClick={onToggleTour}
            aria-label="Toggle guided tour"
            className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#263244] bg-[#0B1018]/90 px-3 text-xs font-medium text-[#F8FAFC]"
          >
            <Route className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            <span>Tour</span>
          </button>
        </div>
      </div>

      {/* Right: Accelerate, Brake, Reverse */}
      <div className="pointer-events-auto flex flex-col items-center gap-2 rounded-2xl border border-[#263244] bg-[#0B1018]/90 p-2 backdrop-blur-md">
        <button
          type="button"
          aria-label="Accelerate"
          onPointerDown={() => setFlag("forward", true)}
          onPointerUp={() => setFlag("forward", false)}
          onPointerCancel={() => setFlag("forward", false)}
          onPointerLeave={() => setFlag("forward", false)}
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#60A5FA] text-[#0B1018] active:opacity-80"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex gap-1.5">
          <button
            type="button"
            aria-label="Brake"
            onPointerDown={() => setFlag("brake", true)}
            onPointerUp={() => setFlag("brake", false)}
            onPointerCancel={() => setFlag("brake", false)}
            onPointerLeave={() => setFlag("brake", false)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] text-[#F87171]"
          >
            <OctagonAlert className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Reverse"
            onPointerDown={() => setFlag("backward", true)}
            onPointerUp={() => setFlag("backward", false)}
            onPointerCancel={() => setFlag("backward", false)}
            onPointerLeave={() => setFlag("backward", false)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] text-[#F8FAFC]"
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
