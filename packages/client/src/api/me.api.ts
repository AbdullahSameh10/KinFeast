import apiClient from "./client";
import type { AuthUser } from "./auth.api";
import type { Recipe } from "./recipes.api";

export interface MyReview {
  id: number | string;
  recipe_id: number | string;
  rating: number;
  comment: string | null;
  created_at: string;
  updated_at: string;
  recipe_title: string;
  recipe_slug: string;
  recipe_image: string | null;
  recipe_status: string;
}

export interface FollowedChef {
  id: string;
  username: string | null;
  name: string;
  bio: string | null;
  profile_image: string | null;
  followed_at: string;
  recipe_count: number;
}

export interface UpdateProfileInput {
  name?: string;
  bio?: string | null;
  profile_image?: string | null;
  country?: string | null;
  currentPassword?: string;
  newPassword?: string;
}

interface FavoritesResponse {
  success: boolean;
  recipes: Recipe[];
  message?: string;
}

interface ReviewsResponse {
  success: boolean;
  reviews: MyReview[];
  message?: string;
}

interface FollowingResponse {
  success: boolean;
  chefs: FollowedChef[];
  message?: string;
}

interface ProfileResponse {
  success: boolean;
  message: string;
  user?: AuthUser;
}

export async function getMyFavorites(): Promise<Recipe[]> {
  const response = await apiClient.get<FavoritesResponse>("/me/favorites");

  if (!response.data.success) {
    throw new Error(
      response.data.message ?? "Unable to load your saved recipes.",
    );
  }

  return response.data.recipes;
}

export async function getMyReviews(): Promise<MyReview[]> {
  const response = await apiClient.get<ReviewsResponse>("/me/reviews");

  if (!response.data.success) {
    throw new Error(
      response.data.message ?? "Unable to load your reviews.",
    );
  }

  return response.data.reviews;
}

export async function getMyFollowing(): Promise<FollowedChef[]> {
  const response = await apiClient.get<FollowingResponse>("/me/following");

  if (!response.data.success) {
    throw new Error(
      response.data.message ?? "Unable to load the chefs you follow.",
    );
  }

  return response.data.chefs;
}

export async function updateMyProfile(
  input: UpdateProfileInput,
): Promise<AuthUser> {
  const response = await apiClient.put<ProfileResponse>("/auth/me", input);

  if (!response.data.success || !response.data.user) {
    throw new Error(response.data.message ?? "Unable to save your changes.");
  }

  return response.data.user;
}
