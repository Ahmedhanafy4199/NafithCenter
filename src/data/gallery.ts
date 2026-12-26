import type { GalleryImage } from "@/types";

/**
 * Real photographs uploaded by the center owner for مركز نافذ للحجامة.
 * All dimensions match the actual image files in /public/images.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: "reception",
    src: "/images/center-reception.jpg",
    alt: "صالة الاستقبال والانتظار في مركز نافذ للحجامة بالدمام",
    caption: "صالة الاستقبال والانتظار الرئيسية",
    category: "reception",
    width: 1024,
    height: 682,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "clinic-room",
    src: "/images/center-clinic-room.jpg",
    alt: "غرفة جلسات الحجامة المجهزة في مركز نافذ بالدمام",
    caption: "غرفة العيادة وتقديم الجلسات",
    category: "clinics",
    width: 1024,
    height: 682,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "consultation-room",
    src: "/images/center-consultation-room.jpg",
    alt: "غرفة التقييم والاستشارة داخل مركز نافذ للحجامة",
    caption: "مكتب الاستشارة والتقييم الأولي",
    category: "clinics",
    width: 1024,
    height: 681,
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "exterior-evening",
    src: "/images/center-exterior-evening.jpg",
    alt: "الواجهة الخارجية لمركز نافذ للحجامة مساءً في الدمام",
    caption: "الواجهة الخارجية للمركز مساءً",
    category: "exterior",
    width: 902,
    height: 1024,
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "exterior-day",
    src: "/images/center-exterior-day.jpg",
    alt: "الواجهة الأمامية لمركز نافذ للحجامة نهارًا",
    caption: "المدخل الرئيسي للمركز نهارًا",
    category: "exterior",
    width: 902,
    height: 1024,
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "waiting-area",
    src: "/images/center-waiting-area.jpg",
    alt: "منطقة الانتظار الداخلية بمركز نافذ للحجامة",
    caption: "منطقة انتظار هادئة للمراجعين",
    category: "reception",
    width: 682,
    height: 1024,
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "exterior-angle",
    src: "/images/center-exterior-angle.jpg",
    alt: "زاوية خارجية لمبنى مركز نافذ للحجامة في الدمام",
    caption: "لقطة جانبية للواجهة الخارجية",
    category: "exterior",
    width: 768,
    height: 1024,
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "womens-entrance",
    src: "/images/center-womens-entrance.jpg",
    alt: "مدخل قسم النساء والمصلى داخل مركز نافذ للحجامة",
    caption: "قسم النساء والمصلى",
    category: "women",
    width: 1024,
    height: 802,
    aspectClass: "aspect-[5/4]",
    
  },
];
