import type { RatingBreakdownItem, ReviewItem } from "@/types";

/**
 * Verified snapshot extracted directly from مركز نافذ للحجامة on Google Maps:
 * https://www.google.com/maps/place/مركز+نافذ+للحجامة/@26.365869,50.077208
 *
 * STRICT POLICY: Zero fake or edited reviews. Every quote below is verbatim
 * from real Google Maps reviewers.
 *
 * When GOOGLE_PLACES_API_KEY is configured in the environment,
 * `src/utils/google-reviews.ts` automatically fetches the latest rating,
 * review count, and highest-rated reviews via Next.js ISR (every 6 hours).
 */
export const googleReviewsSnapshotMeta = {
  rating: 4.6,
  totalReviews: 455,
  lastSyncedAt: "2026-12-26",
  breakdown: [
    { stars: 5, count: 381 },
    { stars: 4, count: 25 },
    { stars: 3, count: 14 },
    { stars: 2, count: 3 },
    { stars: 1, count: 32 },
  ] satisfies RatingBreakdownItem[],
};

export const reviews: ReviewItem[] = [
  {
    id: "g-majed-aldossari",
    reviewerName: "ماجد الدوسري",
    rating: 5,
    dateLabel: "قبل 4 سنوات",
    comment:
      "كثير مرات عملت حجامة في مراكز عدة و لكن مركز نافذ بصراحه مشاء الله عليهم ممتازين من جميع النواحي\nبداية من اول تجي الاستقبال تعبي استمارة معلومات عنك و عن اي تاريخ مرضي لك بالاضافه لاجراء فحوصات مع الاخصائي من اخذ العلامات الحيويه و تدوين ملاحظات لاي مشكلة تعاني منها\nالمكان معقم باستمرار و عناية و نظافة و الادوات استخدام مره واحدة بالاضافة بعدم احساس لاي اللم اثناء عمل الحجامه\nلي زيارات متكرره عندهم لانهم يهتمون بالمريض قبل و اثناء و بعد الحجامه\nموفقين",
    source: "google",
    isPlaceholder: false,
    isLocalGuide: true,
    authorMeta: "مرشد محلي · 168 مراجعة",
    likesCount: 21,
  },
  {
    id: "g-ahad",
    reviewerName: "عهد",
    rating: 5,
    dateLabel: "قبل 4 أشهر",
    comment:
      "مركز جميل ونظيف واشكر اللي بالاستقبال على اسلوبها الجميل واشكر الدكتورة نسرين يدها خفيف مرررة الله يسعدها كنت جاية وخايفه ومتوترة لانه اول مرة اسوي حجامة بس فعلاً مع اسلوبها وكلامها معاي راح التوتر والخووف وبأذن الله لي رجعة لهم",
    source: "google",
    isPlaceholder: false,
    isLocalGuide: true,
    authorMeta: "مرشد محلي · 47 مراجعة",
  },
  {
    id: "g-mohmd-faq",
    reviewerName: "MoHMd FaQ",
    rating: 5,
    dateLabel: "قبل شهر",
    comment:
      "الدكتور ممتاز مواصل معه جلسات حجامة من زمان وموظفة الاستقبال الله يسعدها دائما تتساعد معي حتى في ضغط المواعيد وتحاول قدر استطاعتها استقبالي . شكرا لكم على هذا المركز المميز .",
    source: "google",
    isPlaceholder: false,
    authorMeta: "17 مراجعة",
  },
  {
    id: "g-ssa",
    reviewerName: "S . S . A",
    rating: 5,
    dateLabel: "قبل شهرين",
    comment:
      "انصح فيه مواعيدهم مرنة والأخصائية يدها خفيفة وتذكر الله وهي تشتغل ولطيفة مررره تسولف اشوي تلهيك عشان ماتركز وبأقل من نص إن شاء الله انتو مخلصين ، ثاني مره اجربهم ونفس مستوى النظافه والرقي بالتعامل .💗",
    source: "google",
    isPlaceholder: false,
    isLocalGuide: true,
    authorMeta: "مرشد محلي · 26 مراجعة",
  },
  {
    id: "g-mariam",
    reviewerName: "Mariam",
    rating: 5,
    dateLabel: "قبل أسبوع",
    comment:
      "مركز نافذ للحجامه انا وهو عشره عمر ....اي الم احسه اجيهم والحمدلله اتعافى بفضل الله وقوته ....الدكتورة نسرين يد خفيفه واخلاق وعلم .. الله يبارك لها ...ويبارك لنا فيها ...انصح الجميع بالحجامه",
    source: "google",
    isPlaceholder: false,
    authorMeta: "3 مراجعات",
  },
  {
    id: "g-hassan-alhabib",
    reviewerName: "Hassan Alhabib",
    rating: 5,
    dateLabel: "قبل 3 سنوات",
    comment:
      "ماشاءالله تبارك الله بحكم اني اول مرة اعمل حجامه\nالمكان نظيف ومرتب وتعامل الدكتور احمد قمة في الرقي وبشوش جدااا\nيده خفيفه وشغل ماشاءالله مرتب ونظيف شكرااا من القلب ولي تجربة ان شاء الله",
    source: "google",
    isPlaceholder: false,
    isLocalGuide: true,
    authorMeta: "مرشد محلي · 6 مراجعات",
    likesCount: 1,
  },
  {
    id: "g-abo-saud",
    reviewerName: "Abo saud",
    rating: 5,
    dateLabel: "قبل 3 أشهر",
    comment:
      "محل صغير، لكن كبير في شغله ونتائجه\nنظافة المكان ممتازه\nالموظف أحمد خبير و يده خفيفة ومتمكن ومعلوماته جيدة .\n\nالأسعار :\n• 10 أكواب بـ 200 ريال\n• أكثر من 10 أكواب بـ 250 ريال\n\nيتطلب حجز مسبق، والتجربة ممتازة وأنصح به 👍",
    source: "google",
    isPlaceholder: false,
    isLocalGuide: true,
    authorMeta: "مرشد محلي · 142 مراجعة",
    likesCount: 2,
  },
  {
    id: "g-manar-alanazi",
    reviewerName: "منار العنزي",
    rating: 5,
    dateLabel: "قبل أسبوع",
    comment:
      "ماشاءالله تبارك الله الدكتور نسرين مبدعه\nيدها خفيفه وروحها مرحه ماقصرت معي مررره\nواحسها فاهمه من شغلها وطريقة كلامها🫱🏻🫲🏼",
    source: "google",
    isPlaceholder: false,
    authorMeta: "مراجعتان",
  },
  {
    id: "g-mohamed-alotaibi",
    reviewerName: "Mohamed Alotaibi",
    rating: 5,
    dateLabel: "قبل أسبوعين",
    comment:
      "اشكر الدكتور احمد شغل نظيف ماتحس فيه. أنصحكم فيه وبشده والله على ماأقول شهيد",
    source: "google",
    isPlaceholder: false,
    authorMeta: "3 مراجعات",
  },
  {
    id: "g-osama-alabdulkareem",
    reviewerName: "Osama Alabdulkareem",
    rating: 5,
    dateLabel: "قبل أسبوع",
    comment:
      "مركز حجامه رائع جداً . اتعامل معاهم من سنين\nوالحجامه عندهم جدا رائعه عن تجربه و الدكتور يده خغيفه 👍🏼",
    source: "google",
    isPlaceholder: false,
    isLocalGuide: true,
    authorMeta: "مرشد محلي · 54 مراجعة",
  },
  {
    id: "g-sami-707",
    reviewerName: "SAMI 707",
    rating: 5,
    dateLabel: "قبل 11 شهرًا",
    comment:
      "شغل ممتاز ويده خفيف الاخ احمد الله يعطيه العافيه\nشغل ممتاز ونظافة عاليه",
    source: "google",
    isPlaceholder: false,
    isLocalGuide: true,
    authorMeta: "مرشد محلي · 423 مراجعة",
  },
];
