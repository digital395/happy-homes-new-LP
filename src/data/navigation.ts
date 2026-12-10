export type NavItem = { label: string; href: string | null };

// Top navbar, as in the design. Each link scrolls to its section.
export const mainNav: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Projects", href: "#projects" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQs", href: "#faq" },
  { label: "Enquire Now", href: "#enquire" },
  { label: "Contact details", href: "#contact" },
];