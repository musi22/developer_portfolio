"use client";

import React from "react";
import { ROAD_SEGMENTS, WORLD_ZONES } from "@/lib/world/map";
import type { ZoneId } from "@/lib/world/types";
import { X, Navigation, Check } from "lucide-react";

interface UniverseMiniMapProps {
  truckX: number;
  truckZ: number;
  visitedZones: ZoneId[];
  tourZoneId?: ZoneId;
  expanded: boolean;
  onToggleExpanded: () => void;
  onFastTravel: (zoneId: ZoneId) => void;
}

function toMapCoord(x: number, z: number): { mx: number; my: number } {
  // World spans roughly [-75..75] X and [-70..75] Z mapped to SVG 0..160
  return {
    mx: ((x + 75) / 150) * 160,
    my: ((z + 70) / 145) * 160,
  };
}

export function UniverseMiniMap({
  truckX,
  truckZ,
  visitedZones,
  tourZoneId,
  expanded,
  onToggleExpanded,
  onFastTravel,
}: UniverseMiniMapProps) {
  const truckPt = toMapCoord(truckX, truckZ);

  return (
    <>
      {/* Compact Corner Mini-Map */}
      <div className="hidden rounded-xl border border-[#263244] bg-[#0B1018]/90 p-2.5 shadow-xl backdrop-blur-md md:block">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#94A3B8]">
            WORLD MAP
          </span>
          <button
            type="button"
            onClick={onToggleExpanded}
            className="rounded px-1.5 py-0.5 font-mono text-[10px] text-[#60A5FA] hover:bg-[#111C2C]"
          >
            [M] Expand
          </button>
        </div>

        <svg
          viewBox="0 0 160 160"
          className="h-36 w-36 rounded-lg border border-[#263244] bg-[#090D16]"
          role="img"
          aria-label="Engineering Universe mini-map"
        >
          {ROAD_SEGMENTS.map((seg) => {
            const topLeft = toMapCoord(
              seg.center[0] - seg.width / 2,
              seg.center[1] - seg.length / 2
            );
            const w = (seg.width / 150) * 160;
            const h = (seg.length / 145) * 160;
            return (
              <rect
                key={seg.id}
                x={topLeft.mx}
                y={topLeft.my}
                width={w}
                height={h}
                fill="#1E293B"
              />
            );
          })}

          {WORLD_ZONES.map((z) => {
            const pt = toMapCoord(z.position[0], z.position[2]);
            const isVisited = visitedZones.includes(z.id);
            const isTour = tourZoneId === z.id;
            return (
              <g
                key={z.id}
                className="cursor-pointer"
                onClick={() => onFastTravel(z.id)}
              >
                <circle
                  cx={pt.mx}
                  cy={pt.my}
                  r={isTour ? 6.5 : 5}
                  fill={z.accentColor}
                  opacity={isVisited ? 1 : 0.72}
                  stroke={isTour ? "#F8FAFC" : "#0B1018"}
                  strokeWidth={isTour ? 1.8 : 1}
                />
                <title>{`Fast travel to ${z.title}`}</title>
              </g>
            );
          })}

          {/* Truck Live Indicator */}
          <circle
            cx={truckPt.mx}
            cy={truckPt.my}
            r={4.2}
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth={2}
          />
        </svg>
      </div>

      {/* Expanded Accessible Map & Fast-Travel Directory */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="World Map and Fast Travel Directory"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#263244] bg-[#0B1018] p-6 text-[#F8FAFC] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#263244] pb-4">
              <div>
                <p className="font-mono text-xs text-[#60A5FA]">FAST TRAVEL &amp; NAVIGATION</p>
                <h2 className="mt-1 text-xl font-bold">Engineering Universe Directory</h2>
              </div>
              <button
                type="button"
                onClick={onToggleExpanded}
                aria-label="Close world map"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] text-[#94A3B8] hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-sm text-[#94A3B8]">
              Select any landmark below to fast-travel your electric truck directly to that destination, or drive manually using WASD / Arrow keys.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {WORLD_ZONES.map((zone) => {
                const visited = visitedZones.includes(zone.id);
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => {
                      onFastTravel(zone.id);
                      onToggleExpanded();
                    }}
                    className="flex flex-col justify-between rounded-xl border border-[#263244] bg-[#111C2C] p-4 text-left transition-colors hover:border-[#60A5FA]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold" style={{ color: zone.accentColor }}>
                          {zone.badge}
                        </span>
                        {visited && (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#4ADE80]">
                            <Check className="h-3 w-3" aria-hidden="true" />
                            Visited
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 text-base font-semibold text-[#F8FAFC]">
                        {zone.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#94A3B8]">{zone.subtitle}</p>
                    </div>

                    <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[#60A5FA]">
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Fast travel here</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
