import { RefreshCw, FileText } from "lucide-react";
import { getAllArticles, getAllArticleCategories } from "@/utils/articles";
import { PageHero } from "@/components/shared/page-hero";
import { BlogFilterClient } from "@/features/blog/blog-filter-client";
import { buildPageMetadata } from "@/utils/seo";

export const metadata = buildPageMetadata({
  title: "المدونة والمقالات",
  description:
    "مدونة مركز نافذ للحجامة بالدمام — مقالات منظمة بتصنيفات واضحة ومبنية على ملفات محلية سهلة الإضافة أسبوعيًا بعد المراجعة البشرية.",
  path: "/blog",
  keywords: [
    "مقالات الحجامة",
    "فوائد الحجامة",
    "الحجامة النبوية",
    "مدونة مركز نافذ للحجامة",
  ],
});

export default function BlogPage() {
  const articles = getAllArticles();
  const categories = getAllArticleCategories();

  return (
    <>
      <PageHero
        eyebrow="المدونة التوعوية"
        title="مقالات متخصصة في الحجامة وإرشادات الزيارة"
        description="تُدار المدونة عبر ملفات محتوى محلية (Markdown) سهلة الإضافة والتعديل أسبوعيًا، دون الحاجة إلى قاعدة بيانات أو لوحة تحكم معقدة."
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "المدونة" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
          <BlogFilterClient articles={articles} categories={categories} />
        </div>
      </section>
    </>
  );
}
