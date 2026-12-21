import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function setActiveLenis(instance: Lenis | null) {
  activeLenis = instance;
}

export function stopSmoothScroll() {
  activeLenis?.stop();
}

export function startSmoothScroll() {
  activeLenis?.start();
}
