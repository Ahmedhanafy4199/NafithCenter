import Image from "next/image";
import { Target, Compass, Check } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  HeartbeatLine,
} from "@/components/motion/primitives";

export function VisionGoals() {
  return (
    <section className="section-padding relative overflow-hidden bg-[#141819] text-white">
      {/* Ambient crimson radial lighting (zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="ambient-orb-crimson-dark pointer-events-none absolute -top-40 right-[-8%] h-[540px] w-[540px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson-dark pointer-events-none absolute bottom-[-20%] left-[-8%] h-[460px] w-[460px] rounded-full opacity-70"
      />

      {/* Giant subtle logo watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-10 top-10 hidden opacity-[0.04] lg:block"
      >
        <Image
          src="/images/logo-mark.png"
          alt=""
          width={380}
          height={440}
          className="h-[360px] w-auto object-contain brightness-200 grayscale"
        />
      </div>

      <div className="container relative">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Vision highlight card */}
          <Reveal className="lg:col-span-5">
            <div className="glass-dark rounded-[2rem] border border-white/10 p-7 shadow-2xl sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-crimson/40 bg-brand-crimson/20 px-3.5 py-1.5 text-xs font-semibold text-brand-crimson-muted">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                رؤية المركز
              </div>
              <h2 className="mt-5 text-2xl font-bold leading-snug text-white sm:text-3xl">
                {siteConfig.tagline}
              </h2>
              <div className="mt-3 max-w-[220px]">
                <HeartbeatLine className="h-6" strokeColor="#F5D5D8" opacity={0.7} />
              </div>
              <p className="mt-3 text-sm leading-8 text-white/75 sm:text-base">
                {siteConfig.vision} تنطلق جميع تفاصيل تجربة المراجع في مركز نافذ
                من التوازن بين التنظيم العلمي المعاصر وإحياء سنة الحجامة في بيئة
                لائقة ومريحة.
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src="/images/center-clinic-room.jpg"
                    alt="غرفة عيادة مجهزة داخل مركز نافذ للحجامة"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Goals bento grid */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/85">
                <Target className="h-3.5 w-3.5 text-brand-crimson-muted" aria-hidden="true" />
                أهدافنا
              </div>
              <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                مرتكزات العمل التي نهتم بها في كل زيارة
              </h3>
            </Reveal>

            <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2" stagger={0.09}>
              {siteConfig.goals.map((goal, idx) => (
                <StaggerItem key={goal.title}>
                  <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.05] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-crimson/55 hover:bg-white/[0.08]">
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-crimson text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-lg font-bold text-white/20 transition-colors group-hover:text-brand-crimson-muted/60">
                        0{idx + 1}
                      </span>
                    </div>
                    <h4 className="mt-5 text-base font-bold text-white">{goal.title}</h4>
                    <p className="mt-2 text-sm leading-7 text-white/75">{goal.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
