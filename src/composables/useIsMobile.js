import { onBeforeUnmount, ref } from 'vue';

/**
 * Width below which the phone (390) layout of an example is shown instead of the
 * desktop (1440) one. The desktop layouts already contain their own fluid rules
 * down to ~560px, so everything from tablets up keeps the desktop design.
 */
export const MOBILE_BREAKPOINT = 768;

const QUERY = `(max-width: ${MOBILE_BREAKPOINT - 0.02}px)`;

export function useIsMobile() {
  const mql = window.matchMedia(QUERY);
  const isMobile = ref(mql.matches);
  const onChange = (e) => {
    isMobile.value = e.matches;
  };
  mql.addEventListener('change', onChange);
  onBeforeUnmount(() => mql.removeEventListener('change', onChange));
  return isMobile;
}
