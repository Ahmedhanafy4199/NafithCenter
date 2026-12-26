import type { InstructionGroup } from "@/types";

/**
 * Officially approved Pre- and Post-cupping instructions provided by
 * مركز نافذ للحجامة. Do not add unverified medical guidance.
 */
export const instructionGroups: InstructionGroup[] = [
  {
    id: "before",
    title: "تعليمات ما قبل الجلسة",
    subtitle: "إرشادات الاستعداد قبل موعد الحجامة",
    items: [
      {
        id: "before-fasting",
        title: "الصيام أو الاكتفاء بوجبة خفيفة",
        description:
          "يُفضَّل الصيام عن الطعام لمدة ساعة واحدة قبل الموعد، أو الاكتفاء بوجبة خفيفة وعدم الإكثار في الأكل حتى تكون المعدة خفيفة ومريحة.",
      },
    ],
  },
  {
    id: "after",
    title: "تعليمات ما بعد الجلسة",
    subtitle: "إرشادات العناية بعد انتهاء جلسة الحجامة",
    items: [
      {
        id: "after-food-drink",
        title: "الأكل والشرب",
        description:
          "لا يوجد أي ممنوعات في الطعام أو الشراب، يمكنك تناول وجباتك ومشروباتك المعتادة بشكل طبيعي.",
      },
      {
        id: "after-shower",
        title: "الاستحمام",
        description:
          "يُفضَّل تأخير الاستحمام لفترة بسيطة تتراوح من 4 إلى 6 ساعات بعد الجلسة؛ حفاظًا على جفاف الجلد.",
      },
    ],
  },
];
