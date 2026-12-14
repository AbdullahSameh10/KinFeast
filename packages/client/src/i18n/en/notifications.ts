export const notifications = {
  docTitle: "Notifications",
  badge: "Your updates",
  title: "Notifications",
  subtitle: "Reviews, new followers and decisions about your recipes.",
  markAllRead: "Mark all as read",
  filterAll: "All",
  filterUnread: "Unread",
  loading: "Loading...",
  error: "We couldn't load your notifications.",
  retry: "Try again",
  loadMore: "Load older",
  emptyTitle: "Nothing here yet",
  emptyBody:
    "When someone reviews your recipe, follows you or a recipe of yours is approved, it shows up here.",
  emptyUnreadTitle: "You're all caught up",
  emptyUnreadBody: "No unread notifications.",
  unreadLabel: "Unread",
  review: (actor: string, recipe: string, rating: number) =>
    `${actor} rated ${recipe} ${rating} out of 5`,
  reviewNoRecipe: (actor: string) => `${actor} reviewed your recipe`,
  follow: (actor: string) => `${actor} started following you`,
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
