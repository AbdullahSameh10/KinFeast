export const notifications = {
  docTitle: "الإشعارات",
  badge: "آخر التحديثات",
  title: "الإشعارات",
  subtitle:
    "قرارات وصفاتك وطلبات التوظيف وإعلانات فريق KinFeast.",
  markAllRead: "تعليم الكل كمقروء",
  filterAll: "الكل",
  filterUnread: "غير المقروء",
  loading: "جارٍ التحميل...",
  error: "تعذّر تحميل إشعاراتك.",
  retry: "إعادة المحاولة",
  loadMore: "تحميل الأقدم",
  emptyTitle: "لا يوجد شيء بعد",
  emptyBody:
    "قرارات وصفاتك وطلبات التوظيف وإعلانات فريق KinFeast تظهر هنا.",
  emptyUnreadTitle: "لا شيء غير مقروء",
  emptyUnreadBody: "قرأت كل الإشعارات.",
  unreadLabel: "غير مقروء",
  announcement: (title: string) => title,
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
