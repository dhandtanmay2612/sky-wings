/**
 * Helper function to smoothly scroll to a section by ID
 * @param id - The ID of the element to scroll to
 */
export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
};

