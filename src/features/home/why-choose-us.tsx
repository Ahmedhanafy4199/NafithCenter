import {
  ShieldCheck,
  Sparkles,
  Clock,
  CreditCard,
  MapPin,
  BookOpen,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  SpotlightCard,
} from "@/components/motion/primitives";

const reasons = [
  {
    num: "01",
    icon: ShieldCheck,
    title: "خصوصية مستقلة للرجال والنساء",
    description:
      "فصل واضح في المساحات ومواعيد العمل بين قسم الرجال وقسم النساء لمنح كل مراجع راحة وخصوصية.",
  },
  {
    num: "02",
    icon: Sparkles,
    title: "بيئة صحية هادئة ومنظمة",
    description:
      "صالة استقبال مريحة وعيادات مرتبة كما توثقها الصور الحقيقية المرفقة من داخل المركز في الدمام.",
  },
  {
    num: "03",
    icon: Clock,
    title: "مواعيد عمل واضحة ومباشرة",
    description:
      "ساعات عمل ممتدة للرجال والنساء من السبت إلى الخميس مع عرض حالة الدوام المباشرة بتوقيت الدمام.",
  },
  {
    num: "04",
    icon: CreditCard,
    title: "وسائل دفع إلكترونية مريحة",
    description:
      "إتاحة السداد السريع داخل المركز عبر بطاقات مدى (Mada) وVisa المؤكدة.",
  },
  {
    num: "05",
    icon: BookOpen,
    title: "محتوى توعوي منضبط ومراجع",
    description:
      "عدم نشر أي ادعاءات طبية أو تعليمات غير مراجعة بشريًا التزامًا بمصداقية المركز ووعي المراجعين.",
  },
  {
    num: "06",
    icon: MapPin,
    title: "خدمة الدمام والمنطقة الشرقية",
    description:
      "موقع يخدم المراجعين من الدمام والخبر والظهران، مع موقع واضح ومباشر عبر خرائط Google لسهولة الوصول والاتجاهات.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden section-padding bg-surface-subtle">
      <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-60" aria-hidden="true" />
      <div className="container relative">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="مميزات المركز"
            title="لماذا يختار المراجعون مركز نافذ للحجامة؟"
            subtitle="نركز على تجربة هادئة، معلومات صادقة، وسهولة الوصول إلى كل ما يحتاجه المراجع قبل زيارته للمركز."
          />
        </Reveal>

        <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <SpotlightCard className="h-full p-7">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-crimson-muted/60 bg-brand-crimson-soft text-brand-crimson transition-all duration-300 group-hover:scale-105 group-hover:bg-brand-crimson group-hover:text-white group-hover:shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-2xl font-bold tracking-tight text-brand-charcoal-muted/25 transition-colors duration-300 group-hover:text-brand-crimson/35">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-brand-charcoal-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-brand-charcoal-soft">
                    {item.description}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
