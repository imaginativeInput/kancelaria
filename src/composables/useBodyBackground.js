import { onBeforeUnmount, watchEffect } from 'vue';

/** Mirrors the `body { background }` of the original static page (visible on overscroll). */
export function useBodyBackground(isMobile, { desktop, mobile }) {
  const previous = document.body.style.background;
  watchEffect(() => {
    document.body.style.background = isMobile.value ? mobile : desktop;
  });
  onBeforeUnmount(() => {
    document.body.style.background = previous;
  });
}
