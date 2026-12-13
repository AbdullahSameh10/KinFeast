import apiClient from "./client";

export interface ChefAnalyticsTotals {
  followers: number;
  profile_views: number;
  profile_views_30d: number;
  recipes_total: number;
  recipes_published: number;
  recipes_pending: number;
  likes: number;
  views: number;
  reviews: number;
  average_rating: number | null;
}

export interface ChefAnalyticsCategory {
  id: number;
  name: string;
  slug: string;
  views: number;
  likes: number;
  recipes: number;
}

export interface ChefAnalyticsCountry {
  country: string;
  views: number;
}

export interface ChefAnalyticsRecipeCountry {
  country: string;
  views: number;
}

export interface ChefAnalyticsRecipe {
  id: string;
  title: string;
  slug: string;
  status: string;
  recipe_image: string | null;
  created_at: string;
  likes: number;
  views: number;
  reviews: number;
  average_rating: number | null;
  countries: ChefAnalyticsRecipeCountry[];
}

export interface ChefAnalyticsPoint {
  day: string;
  total: number;
}

export interface ChefAnalytics {
  totals: ChefAnalyticsTotals;
  topCategories: ChefAnalyticsCategory[];
  audienceByCountry: ChefAnalyticsCountry[];
  recipes: ChefAnalyticsRecipe[];
  viewsByDay: ChefAnalyticsPoint[];
  profileViewsByDay: ChefAnalyticsPoint[];
  followersByDay: ChefAnalyticsPoint[];
  days: number;
}

export const getChefAnalytics = async (): Promise<ChefAnalytics> => {
  const { data } = await apiClient.get<{
    success: boolean;
    analytics: ChefAnalytics;
  }>("/me/analytics");

  return data.analytics;
};

export const recordChefProfileView = async (
  username: string,
): Promise<void> => {
  await apiClient.post(`/chefs/${encodeURIComponent(username)}/profile-view`);
};
