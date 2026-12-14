export const notifications = {
  docTitle: "Notifications",
  badge: "Your updates",
  title: "Notifications",
  subtitle:
    "Decisions about your recipes, your job applications and announcements from the KinFeast team.",
  markAllRead: "Mark all as read",
  filterAll: "All",
  filterUnread: "Unread",
  loading: "Loading...",
  error: "We couldn't load your notifications.",
  retry: "Try again",
  loadMore: "Load older",
  emptyTitle: "Nothing here yet",
  emptyBody:
    "Decisions about your recipes, your job applications and announcements from the KinFeast team show up here.",
  emptyUnreadTitle: "You're all caught up",
  emptyUnreadBody: "No unread notifications.",
  unreadLabel: "Unread",
  announcement: (title: string) => title,
  recipeApproved: (recipe: string) => `Your recipe ${recipe} is now live`,
  recipeRejected: (recipe: string) => `Your recipe ${recipe} was not approved`,
  applicationStatus: (job: string, status: string) =>
    `Your application for ${job} is now ${status}`,
  statuses: {
    submitted: "submitted",
    shortlisted: "shortlisted",
    hired: "hired",
    rejected: "rejected",
    withdrawn: "withdrawn",
  } as Record<string, string>,
};
