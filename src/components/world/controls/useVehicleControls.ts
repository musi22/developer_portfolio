"use client";

import { useEffect, useRef } from "react";
import type { ControlInput } from "@/lib/world/types";

interface UseVehicleControlsOptions {
  inputRef: React.MutableRefObject<ControlInput>;
  enabled: boolean;
  hasActiveModal: boolean;
  onInteract: () => void;
  onToggleMap: () => void;
  onRespawn: () => void;
  onHorn: () => void;
  onEscape: () => void;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  if (target.closest("[role='dialog']")) return true;
  return false;
}

export function useVehicleControls({
  inputRef,
  enabled,
  hasActiveModal,
  onInteract,
  onToggleMap,
  onRespawn,
  onHorn,
  onEscape,
}: UseVehicleControlsOptions) {
  const callbacksRef = useRef({
    onInteract,
    onToggleMap,
    onRespawn,
    onHorn,
    onEscape,
  });

  useEffect(() => {
    callbacksRef.current = {
      onInteract,
      onToggleMap,
      onRespawn,
      onHorn,
      onEscape,
    };
  });

  useEffect(() => {
    const resetMovement = () => {
      inputRef.current.forward = false;
      inputRef.current.backward = false;
      inputRef.current.left = false;
      inputRef.current.right = false;
      inputRef.current.brake = false;
      inputRef.current.boost = false;
      inputRef.current.jump = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Escape") {
        callbacksRef.current.onEscape();
        return;
      }

      if (isEditableElement(e.target) || hasActiveModal) {
        return;
      }

      if (!enabled) return;

      const code = e.code;
      const handledMoveKeys = [
        "KeyW",
        "ArrowUp",
        "KeyS",
        "ArrowDown",
        "KeyA",
        "ArrowLeft",
        "KeyD",
        "ArrowRight",
        "Space",
      ];

      if (handledMoveKeys.includes(code)) {
        e.preventDefault();
      }

      switch (code) {
        case "KeyW":
        case "ArrowUp":
          inputRef.current.forward = true;
          break;
        case "KeyS":
        case "ArrowDown":
          inputRef.current.backward = true;
          break;
        case "KeyA":
        case "ArrowLeft":
          inputRef.current.left = true;
          break;
        case "KeyD":
        case "ArrowRight":
          inputRef.current.right = true;
          break;
        case "Space":
          inputRef.current.brake = true;
          break;
        case "ShiftLeft":
        case "ShiftRight":
          inputRef.current.boost = true;
          break;
        case "KeyJ":
          inputRef.current.jump = true;
          break;
        case "Enter":
          if (!e.repeat) callbacksRef.current.onInteract();
          break;
        case "KeyM":
          if (!e.repeat) callbacksRef.current.onToggleMap();
          break;
        case "KeyR":
          if (!e.repeat) callbacksRef.current.onRespawn();
          break;
        case "KeyH":
          if (!e.repeat) callbacksRef.current.onHorn();
          break;
        default:
          break;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          inputRef.current.forward = false;
          break;
        case "KeyS":
        case "ArrowDown":
          inputRef.current.backward = false;
          break;
        case "KeyA":
        case "ArrowLeft":
          inputRef.current.left = false;
          break;
        case "KeyD":
        case "ArrowRight":
          inputRef.current.right = false;
          break;
        case "Space":
          inputRef.current.brake = false;
          break;
        case "ShiftLeft":
        case "ShiftRight":
          inputRef.current.boost = false;
          break;
        case "KeyJ":
          inputRef.current.jump = false;
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", resetMovement);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", resetMovement);
      resetMovement();
    };
  }, [inputRef, enabled, hasActiveModal]);
}
