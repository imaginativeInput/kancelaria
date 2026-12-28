import { onBeforeUnmount, onMounted, ref } from 'vue';

/**
 * True once the element in `target` (a template ref) has come into view; it never turns back.
 * `margin` moves the bottom edge that counts, e.g. '-20%' waits until the element is a fifth of
 * the screen up. For a piece of motion that should start when it can be seen.
 */
export function useInView(target, margin = '-20%') {
  const seen = ref(false);
  let observer = null;
  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.value = true;
        observer.disconnect();
      },
      { rootMargin: `0px 0px ${margin} 0px` },
    );
    if (target.value) observer.observe(target.value);
  });
  onBeforeUnmount(() => observer?.disconnect());
  return seen;
}
