import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "الخدمات", href: "/services" },
  { label: "التعليمات", href: "/instructions" },
  { label: "المدونة", href: "/blog" },
  { label: "التقييمات", href: "/reviews" },
  { label: "الأسئلة الشائعة", href: "/faq" },
  { label: "تواصل معنا", href: "/contact" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "الصفحة الرئيسية", href: "/" },
  { label: "من نحن ورؤيتنا", href: "/about" },
  { label: "الخدمات", href: "/services" },
  { label: "تقييمات المراجعين", href: "/reviews" },
  { label: "تواصل معنا", href: "/contact" },
];

export const footerInfoLinks: NavItem[] = [
  { label: "المدونة والمقالات", href: "/blog" },
  { label: "التعليمات قبل وبعد الحجامة", href: "/instructions" },
  { label: "الأسئلة الشائعة", href: "/faq" },
];
