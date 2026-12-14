import apiClient from "./client";

export interface Collection {
  id: string;
  name: string;
  description: string | null;
  is_public: boolean;
  created_at: string;
  updated_at: string;
  recipe_count?: number;
  cover_title?: string | null;
  cover_image?: string | null;
}

export interface CollectionRecipe {
  id: string;
  title: string;
  slug: string;
  recipe_image: string | null;
  cooking_time: number | null;
  difficulty: string | null;
  added_at: string;
}

export interface PublicCollection {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
  owner_name: string;
  owner_username: string | null;
  owner_image: string | null;
}

const readError = (error: unknown, fallback: string): Error => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof (error as { response?: { data?: { message?: unknown } } }).response
      ?.data?.message === "string"
  ) {
    return new Error(
      (error as { response: { data: { message: string } } }).response.data.message,
    );
  }

  return new Error(fallback);
};

export const getMyCollections = async (): Promise<Collection[]> => {
  try {
    const response = await apiClient.get("/collections");
    return response.data.collections ?? [];
  } catch (error) {
    throw readError(error, "Unable to load your collections.");
  }
};

export const getCollection = async (
  id: string,
): Promise<{ collection: Collection; recipes: CollectionRecipe[] }> => {
  try {
    const response = await apiClient.get(`/collections/${id}`);
    return { collection: response.data.collection, recipes: response.data.recipes ?? [] };
  } catch (error) {
    throw readError(error, "Unable to load that collection.");
  }
};

export const createCollection = async (input: {
  name: string;
  description?: string;
  isPublic?: boolean;
}): Promise<Collection> => {
  try {
    const response = await apiClient.post("/collections", input);
    return response.data.collection;
  } catch (error) {
    throw readError(error, "Unable to create the collection.");
  }
};

export const updateCollection = async (
  id: string,
  input: { name?: string; description?: string | null; isPublic?: boolean },
): Promise<Collection> => {
  try {
    const response = await apiClient.patch(`/collections/${id}`, input);
    return response.data.collection;
  } catch (error) {
    throw readError(error, "Unable to update the collection.");
  }
};

export const deleteCollection = async (id: string): Promise<void> => {
  try {
    await apiClient.delete(`/collections/${id}`);
  } catch (error) {
    throw readError(error, "Unable to delete the collection.");
  }
};

export const addRecipeToCollection = async (
  collectionId: string,
  recipeId: string,
): Promise<void> => {
  try {
    await apiClient.post(`/collections/${collectionId}/recipes`, { recipeId });
  } catch (error) {
    throw readError(error, "Unable to save that recipe.");
  }
};

export const removeRecipeFromCollection = async (
  collectionId: string,
  recipeId: string,
): Promise<void> => {
  try {
    await apiClient.delete(`/collections/${collectionId}/recipes/${recipeId}`);
  } catch (error) {
    throw readError(error, "Unable to remove that recipe.");
  }
};

export const getRecipeMemberships = async (
  recipeId: string,
): Promise<{ id: string; name: string }[]> => {
  try {
    const response = await apiClient.get(`/collections/recipe/${recipeId}`);
    return response.data.memberships ?? [];
  } catch (error) {
    throw readError(error, "Unable to check your collections.");
  }
};

export const getPublicCollection = async (
  id: string,
): Promise<{ collection: PublicCollection; recipes: CollectionRecipe[] }> => {
  try {
    const response = await apiClient.get(`/collections/public/${id}`);
    return {
      collection: response.data.collection,
      recipes: response.data.recipes ?? [],
    };
  } catch (error) {
    throw readError(error, "Unable to load that collection.");
  }
};
