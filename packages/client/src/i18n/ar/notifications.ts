export const notifications = {
  docTitle: "الإشعارات",
  badge: "آخر التحديثات",
  title: "الإشعارات",
  subtitle: "التقييمات والمتابعات والقرارات الخاصة بوصفاتك.",
  markAllRead: "تعليم الكل كمقروء",
  filterAll: "الكل",
  filterUnread: "غير المقروء",
  loading: "جارٍ التحميل...",
  error: "تعذّر تحميل إشعاراتك.",
  retry: "إعادة المحاولة",
  loadMore: "تحميل الأقدم",
  emptyTitle: "لا يوجد شيء بعد",
  emptyBody:
    "عندما يقيّم أحدهم وصفتك أو يتابعك أو تُعتمد إحدى وصفاتك، سيظهر ذلك هنا.",
  emptyUnreadTitle: "لا شيء غير مقروء",
  emptyUnreadBody: "قرأت كل الإشعارات.",
  unreadLabel: "غير مقروء",
  review: (actor: string, recipe: string, rating: number) =>
    `${actor} قيّم ${recipe} بـ${rating} من ٥`,
  reviewNoRecipe: (actor: string) => `${actor} قيّم وصفتك`,
  follow: (actor: string) => `${actor} بدأ متابعتك`,
  recipeApproved: (recipe: string) => `وصفتك ${recipe} أصبحت منشورة`,
  recipeRejected: (recipe: string) => `وصفتك ${recipe} لم تُعتمد`,
  applicationStatus: (job: string, status: string) =>
    `طلبك على وظيفة ${job} أصبح: ${status}`,
  statuses: {
    submitted: "مُقدَّم",
    shortlisted: "في القائمة المختصرة",
    hired: "تم التوظيف",
    rejected: "مرفوض",
    withdrawn: "مسحوب",
  } as Record<string, string>,
};
