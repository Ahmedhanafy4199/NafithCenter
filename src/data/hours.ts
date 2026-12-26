import type { DepartmentHours } from "@/types";

/**
 * Confirmed working hours provided by the center owner.
 * Women's section is closed on Fridays.
 */
export const workingHours: DepartmentHours[] = [
  {
    id: "men",
    title: "قسم الرجال",
    subtitle: "مواعيد استقبال قسم الرجال في الدمام",
    rows: [
      {
        days: "السبت إلى الخميس",
        hours: "من 7:00 صباحًا إلى 11:00 مساءً",
      },
      {
        days: "الجمعة",
        hours: "من 4:00 مساءً إلى 10:00 مساءً",
      },
    ],
  },
  {
    id: "women",
    title: "قسم النساء",
    subtitle: "مواعيد استقبال قسم النساء بخصوصية تامة",
    rows: [
      {
        days: "السبت إلى الخميس",
        hours: "من 2:00 ظهرًا إلى 10:00 مساءً",
      },
    ],
  },
];
