import type { ServiceItem } from "@/types";

/**
 * Services structure ready for approval and expansion.
 * Per project instructions, DO NOT treat any placeholder entry as a confirmed
 * service, price, or medical claim until approved by مركز نافذ للحجامة.
 * You can easily edit, remove, or add services here — detail pages are generated automatically.
 */
export const services: ServiceItem[] = [
  {
    slug: "men-section",
    title: "قسم الرجال",
    category: "الأقسام",
    shortDescription:
      "قسم مخصص لاستقبال المراجعين من الرجال وفق مواعيد العمل المعتمدة، مع مراعاة الخصوصية وتنظيم الجلسات.",
    description:
      "يستقبل قسم الرجال في مركز نافذ للحجامة المراجعين يوميًا من السبت إلى الخميس (7:00 صباحًا – 11:00 مساءً) ويوم الجمعة (4:00 مساءً – 10:00 مساءً). سيتم إضافة قائمة أنواع الجلسات والتفاصيل المعتمدة فور اعتمادها من إدارة المركز.",
    highlights: [
      "مواعيد عمل ممتدة من السبت إلى الخميس",
      "استقبال يوم الجمعة في الفترة المسائية",
      "بيئة استقبال وعيادات منظمة ومهيأة",
      "تفاصيل الجلسات المعتمدة قيد الإضافة بعد المراجعة",
    ],
    targetAudience: "الرجال من أهالي الدمام والمناطق المجاورة",
    sessionNote: "الأسعار وتفاصيل كل جلسة سيتم إضافتها بعد تأكيد إدارة المركز.",
    iconName: "shieldCheck",
    featured: true,
    isPlaceholder: false,
    statusLabel: "قسم معتمد (المواعيد مؤكدة)",
  },
  {
    slug: "women-section",
    title: "قسم النساء",
    category: "الأقسام",
    shortDescription:
      "قسم مستقل ومخصص لاستقبال النساء بخصوصية كاملة، من السبت إلى الخميس من 2:00 ظهرًا إلى 10:00 مساءً.",
    description:
      "يوفر مركز نافذ للحجامة قسمًا مستقلًا للنساء يراعي أعلى درجات الخصوصية والراحة. مواعيد العمل المعتمدة من السبت إلى الخميس (2:00 ظهرًا – 10:00 مساءً). سيتم إضافة قائمة الخدمات النسائية المعتمدة فور استلامها.",
    highlights: [
      "مدخل ومساحة مخصصة لخصوصية المراجعات",
      "مواعيد عمل واضحة من السبت إلى الخميس",
      "تفاصيل الخدمات النسائية المعتمدة قيد الإضافة",
    ],
    targetAudience: "النساء من أهالي الدمام والمنطقة الشرقية",
    sessionNote: "يُرجى التواصل عبر القنوات الرسمية للتأكد من المواعيد المتاحة والخدمات المعتمدة.",
    iconName: "users",
    featured: true,
    isPlaceholder: false,
    statusLabel: "قسم معتمد (المواعيد مؤكدة)",
  },
  
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((item) => item.slug === slug);
}

export function getFeaturedServices(): ServiceItem[] {
  return services.filter((item) => item.featured);
}
