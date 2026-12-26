import type { FaqCategory, FaqItem } from "@/types";

export const faqCategories: FaqCategory[] = [
  { id: "general", label: "الحجز والمواعيد" },
  { id: "visit", label: "الزيارة والأقسام" },
  { id: "medical", label: "الاستفسارات الصحية (قيد الاعتماد)" },
];

/**
 * Confirmed operational FAQs + clearly labeled placeholders for medical/clinical answers.
 * Never publish invented medical advice before review by the center's qualified team.
 */
export const faqItems: FaqItem[] = [
  {
    id: "hours-men",
    categoryId: "general",
    question: "ما هي مواعيد العمل في قسم الرجال؟",
    answer:
      "يستقبل قسم الرجال من السبت إلى الخميس من الساعة 7:00 صباحًا حتى 11:00 مساءً، ويوم الجمعة من الساعة 4:00 مساءً حتى 10:00 مساءً.",
  },
  {
    id: "hours-women",
    categoryId: "general",
    question: "ما هي مواعيد العمل في قسم النساء؟",
    answer:
      "يستقبل قسم النساء من السبت إلى الخميس من الساعة 2:00 ظهرًا حتى 10:00 مساءً.",
  },
  {
    id: "booking-channel",
    categoryId: "general",
    question: "كيف يمكنني التواصل مع المركز أو حجز موعد؟",
    answer:
      "يمكنكم التواصل والحجز مباشرة عبر واتساب على الرقم 01122000000، أو عبر البريد الإلكتروني abohanafy381@gmail.com، أو من خلال حسابات المركز الرسمية على منصات التواصل الاجتماعي.",
  },
  {
    id: "payment-methods",
    categoryId: "visit",
    question: "ما هي وسائل الدفع المتاحة داخل المركز؟",
    answer:
      "تتوفر وسائل الدفع عبر بطاقة مدى (Mada) وVisa. يُرجى التواصل مع المركز عند الحاجة للاستفسار عن أي خيارات إضافية.",
  },
  {
    id: "separate-sections",
    categoryId: "visit",
    question: "هل يوجد قسم مستقل للنساء بخصوصية؟",
    answer:
      "نعم، يضم مركز نافذ للحجامة قسمًا مستقلًا ومخصصًا للنساء مع مواعيد عمل منفصلة، مراعاةً للراحة والخصوصية.",
  },
  {
    id: "location",
    categoryId: "visit",
    question: "أين يقع مركز نافذ للحجامة؟",
    answer:
      "يقع المركز في مدينة الدمام بالمنطقة الشرقية في المملكة العربية السعودية. سيتم إضافة العنوان التفصيلي ورابط خرائط Google المعتمد فور استلامهما من إدارة المركز.",
  },
  {
    id: "medical-eligibility",
    categoryId: "medical",
    question: "[سؤال قيد الاعتماد] من هم الأشخاص المناسبون لإجراء الحجامة وما الحالات التي تستدعي استشارة الطبيب؟",
    answer:
      "محتوى طبي قيد الإعداد والمراجعة من قِبل المختصين في مركز نافذ للحجامة. لا ننشر تعليمات أو أحكامًا طبية قبل اعتمادها رسميًا من الفريق المختص.",
    isPlaceholder: true,
  },
  {
    id: "medical-frequency",
    categoryId: "medical",
    question: "[سؤال قيد الاعتماد] ما الفترة المناسبة بين جلسات الحجامة؟",
    answer:
      "محتوى طبي قيد الإعداد والمراجعة البشرية من قِبل إدارة المركز، وسيُحدَّث فور استلام النصوص المعتمدة.",
    isPlaceholder: true,
  },
];
