// Primary navigation — surfaced as the Figma-style bottom toolbar.
// "anchor" items scroll to a homepage section (scroll-spy); "route" items navigate.

export type NavKind = "route" | "anchor";

export type NavItem = {
  id: string;
  label: string;
  href: string;
  hint: string; // keyboard shortcut, shown in tooltip
  kind: NavKind;
  sectionId?: string; // for scroll-spy on the homepage
};

export const nav: NavItem[] = [
  { id: "home", label: "Home", href: "/", hint: "V", kind: "route", sectionId: "top" },
  { id: "work", label: "Work", href: "/#work", hint: "F", kind: "anchor", sectionId: "work" },
  { id: "about", label: "About", href: "/about", hint: "A", kind: "route" },
  { id: "play", label: "Play", href: "/play", hint: "P", kind: "route" },
  { id: "contact", label: "Contact", href: "/#contact", hint: "C", kind: "anchor", sectionId: "contact" },
];

// homepage sections observed for scroll-spy active state
export const spySections = ["top", "work", "contact"] as const;
