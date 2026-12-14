import { DAILY_LIMIT } from "./publicApi.service.js";
import { FREE_PLAN_DAILY_LIMIT, KEY_PREFIX } from "./apiKey.service.js";

const SITE_URL = (process.env.SITE_URL ?? "https://kinfeast.vercel.app").replace(
  /\/+$/,
  "",
);

const errorResponse = (description: string) => ({
  description,
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/Error" },
    },
  },
});

const rateLimitHeaders = {
  "X-RateLimit-Limit": {
    description: "Requests allowed in the current daily window.",
    schema: { type: "integer", example: FREE_PLAN_DAILY_LIMIT },
  },
  "X-RateLimit-Remaining": {
    description: "Requests left in the current daily window.",
    schema: { type: "integer", example: 997 },
  },
  "X-RateLimit-Window": {
    description: "Length of the window. Always daily.",
    schema: { type: "string", example: "daily" },
  },
  "X-RateLimit-Method": {
    description: "Whether the request was counted against an API key or an address.",
    schema: { type: "string", enum: ["key", "ip"], example: "key" },
  },
  "X-RateLimit-Plan": {
    description: "Plan the allowance came from.",
    schema: { type: "string", example: "free" },
  },
};

const rateLimitResponse = {
  description: "The daily allowance for this key or address is used up.",
  headers: {
    "Retry-After": {
      description: "Seconds until the window resets.",
      schema: { type: "integer", example: 86400 },
    },
    ...rateLimitHeaders,
  },
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/RateLimitError" },
    },
  },
};

const recipeSummary = {
  type: "object",
  properties: {
    id: { type: "string", example: "42" },
    title: { type: "string", example: "Beef Stew" },
    slug: { type: "string", example: "beef-stew" },
    description: { type: "string", nullable: true },
    cooking_time: { type: "integer", nullable: true, example: 90 },
    difficulty: { type: "string", nullable: true, example: "Medium" },
    recipe_image: { type: "string", nullable: true },
    created_at: { type: "string", format: "date-time" },
    category: { type: "string", nullable: true, example: "Beef" },
    category_slug: { type: "string", nullable: true, example: "beef" },
    chef_name: { type: "string", example: "Sara Ahmed" },
    chef_username: { type: "string", example: "sara-ahmed" },
  },
};

const exampleRecipe = {
  id: "42",
  title: "Beef Stew",
  slug: "beef-stew",
  description: "Slow-cooked beef with root vegetables and a rich gravy.",
  cooking_time: 90,
  difficulty: "Medium",
  recipe_image: "https://example.com/beef-stew.jpg",
  created_at: "2026-12-01T18:22:10.000Z",
  category: "Beef",
  category_slug: "beef",
  chef_name: "Sara Ahmed",
  chef_username: "sara-ahmed",
};

export const buildOpenApiDocument = (serverUrl: string) => ({
  openapi: "3.0.3",
  info: {
    title: "KinFeast Public API",
    version: "1.0.0",
    summary: "Read-only access to published recipes, categories and public chef profiles.",
    description:
      "The KinFeast public API is read-only. It returns published recipes, categories and public chef profiles, and never reviews or personal data.\n\n" +
      `Calls without a key are limited to ${DAILY_LIMIT} requests a day per address. ` +
      `An API key raises that to ${FREE_PLAN_DAILY_LIMIT} requests a day on the free plan; when the allowance is used up the API answers 429 until the window resets 24 hours later.`,
    contact: {
      name: "KinFeast",
      url: `${SITE_URL}/contact`,
    },
    license: {
      name: "KinFeast API & content licensing",
      url: `${SITE_URL}/business/api`,
    },
  },
  servers: [
    {
      url: `${serverUrl}/api/public`,
      description: "KinFeast public API",
    },
  ],
  tags: [
    { name: "Recipes", description: "Published recipes." },
    { name: "Categories", description: "Recipe categories." },
    { name: "Chefs", description: "Public chef profiles." },
  ],
  paths: {
    "/": {
      get: {
        tags: ["Recipes"],
        summary: "API index",
        description: "Lists the endpoints, the version and the limits that apply.",
        security: [],
        responses: {
          200: {
            description: "The API index.",
            headers: rateLimitHeaders,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    name: { type: "string", example: "KinFeast public API" },
                    version: { type: "string", example: "1" },
                    readOnly: { type: "boolean", example: true },
                    anonymousDailyLimit: { type: "integer", example: DAILY_LIMIT },
                    keyDailyLimit: {
                      type: "integer",
                      example: FREE_PLAN_DAILY_LIMIT,
                    },
                    docs: { type: "string", example: `${SITE_URL}/developers` },
                    openapi: {
                      type: "string",
                      example: `${serverUrl}/api/public/openapi.json`,
                    },
                    endpoints: { type: "array", items: { type: "string" } },
                  },
                },
              },
            },
          },
          429: rateLimitResponse,
        },
      },
    },
    "/recipes": {
      get: {
        tags: ["Recipes"],
        summary: "List published recipes",
        description:
          "Returns published recipes, newest first, paged. Filter by category slug or search the title.",
        security: [{ ApiKeyAuth: [] }, {}],
        parameters: [
          {
            name: "page",
            in: "query",
            description: "Page number, starting at 1.",
            schema: { type: "integer", minimum: 1, default: 1 },
          },
          {
            name: "limit",
            in: "query",
            description: "Recipes per page, 1 to 50.",
            schema: { type: "integer", minimum: 1, maximum: 50, default: 20 },
          },
          {
            name: "category",
            in: "query",
            description: "Category slug, such as beef.",
            schema: { type: "string" },
          },
          {
            name: "q",
            in: "query",
            description: "Text to look for in the recipe title.",
            schema: { type: "string" },
          },
        ],
        responses: {
          200: {
            description: "A page of recipes.",
            headers: rateLimitHeaders,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    recipes: {
                      type: "array",
                      items: { $ref: "#/components/schemas/RecipeSummary" },
                    },
                    total: { type: "integer", example: 104 },
                    page: { type: "integer", example: 1 },
                    limit: { type: "integer", example: 20 },
                  },
                },
                example: {
                  success: true,
                  recipes: [exampleRecipe],
                  total: 104,
                  page: 1,
                  limit: 20,
                },
              },
            },
          },
          401: errorResponse("The API key is unknown or revoked."),
          429: rateLimitResponse,
          500: errorResponse("The API could not list recipes."),
        },
      },
    },
    "/recipes/{slug}": {
      get: {
        tags: ["Recipes"],
        summary: "Get one recipe",
        description: "Returns a published recipe by its slug, with its instructions.",
        security: [{ ApiKeyAuth: [] }, {}],
        parameters: [
          {
            name: "slug",
            in: "path",
            required: true,
            description: "The recipe slug.",
            schema: { type: "string", example: "beef-stew" },
          },
        ],
        responses: {
          200: {
            description: "The recipe.",
            headers: rateLimitHeaders,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    recipe: { $ref: "#/components/schemas/RecipeDetail" },
                  },
                },
                example: {
                  success: true,
                  recipe: {
                    ...exampleRecipe,
                    instructions:
                      "1. Brown the beef.\n2. Add the vegetables and stock.\n3. Simmer for 90 minutes.",
                  },
                },
              },
            },
          },
          401: errorResponse("The API key is unknown or revoked."),
          404: errorResponse("No published recipe has that slug."),
          429: rateLimitResponse,
          500: errorResponse("The API could not load that recipe."),
        },
      },
    },
    "/categories": {
      get: {
        tags: ["Categories"],
        summary: "List categories",
        description:
          "Returns every category with the number of published recipes in it.",
        security: [{ ApiKeyAuth: [] }, {}],
        responses: {
          200: {
            description: "The categories.",
            headers: rateLimitHeaders,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    categories: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Category" },
                    },
                  },
                },
                example: {
                  success: true,
                  categories: [
                    { id: "3", name: "Beef", slug: "beef", published_recipes: 18 },
                  ],
                },
              },
            },
          },
          401: errorResponse("The API key is unknown or revoked."),
          429: rateLimitResponse,
          500: errorResponse("The API could not list categories."),
        },
      },
    },
    "/chefs": {
      get: {
        tags: ["Chefs"],
        summary: "List chefs",
        description:
          "Returns chefs who have at least one published recipe, most published first.",
        security: [{ ApiKeyAuth: [] }, {}],
        parameters: [
          {
            name: "limit",
            in: "query",
            description: "How many chefs to return, 1 to 50.",
            schema: { type: "integer", minimum: 1, maximum: 50, default: 20 },
          },
        ],
        responses: {
          200: {
            description: "The chefs.",
            headers: rateLimitHeaders,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    chefs: {
                      type: "array",
                      items: { $ref: "#/components/schemas/ChefSummary" },
                    },
                  },
                },
                example: {
                  success: true,
                  chefs: [
                    {
                      username: "sara-ahmed",
                      name: "Sara Ahmed",
                      bio: "Home cook, bread obsessive.",
                      profile_image: "https://example.com/sara.jpg",
                      published_recipes: 12,
                    },
                  ],
                },
              },
            },
          },
          401: errorResponse("The API key is unknown or revoked."),
          429: rateLimitResponse,
          500: errorResponse("The API could not list chefs."),
        },
      },
    },
    "/chefs/{username}": {
      get: {
        tags: ["Chefs"],
        summary: "Get one chef",
        description:
          "Returns a chef's public profile and their 50 most recent published recipes.",
        security: [{ ApiKeyAuth: [] }, {}],
        parameters: [
          {
            name: "username",
            in: "path",
            required: true,
            description: "The chef's username.",
            schema: { type: "string", example: "sara-ahmed" },
          },
        ],
        responses: {
          200: {
            description: "The chef.",
            headers: rateLimitHeaders,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    chef: { $ref: "#/components/schemas/ChefDetail" },
                  },
                },
              },
            },
          },
          401: errorResponse("The API key is unknown or revoked."),
          404: errorResponse("No chef has that username."),
          429: rateLimitResponse,
          500: errorResponse("The API could not load that chef."),
        },
      },
    },
  },
  components: {
    securitySchemes: {
      ApiKeyAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: `${KEY_PREFIX}...`,
        description:
          `Send your key as "Authorization: Bearer ${KEY_PREFIX}...". ` +
          `Keys are created in your KinFeast settings at ${SITE_URL}/settings and shown once. ` +
          "Calls without a key still work, at the lower address limit.",
      },
    },
    schemas: {
      RecipeSummary: recipeSummary,
      RecipeDetail: {
        type: "object",
        properties: {
          ...recipeSummary.properties,
          instructions: { type: "string", nullable: true },
        },
      },
      Category: {
        type: "object",
        properties: {
          id: { type: "string", example: "3" },
          name: { type: "string", example: "Beef" },
          slug: { type: "string", example: "beef" },
          published_recipes: { type: "integer", example: 18 },
        },
      },
      ChefSummary: {
        type: "object",
        properties: {
          username: { type: "string", example: "sara-ahmed" },
          name: { type: "string", example: "Sara Ahmed" },
          bio: { type: "string", nullable: true },
          profile_image: { type: "string", nullable: true },
          published_recipes: { type: "integer", example: 12 },
        },
      },
      ChefDetail: {
        type: "object",
        properties: {
          username: { type: "string", example: "sara-ahmed" },
          name: { type: "string", example: "Sara Ahmed" },
          bio: { type: "string", nullable: true },
          profile_image: { type: "string", nullable: true },
          title: { type: "string", nullable: true, example: "Pastry chef" },
          location: { type: "string", nullable: true, example: "Cairo, Egypt" },
          recipes: {
            type: "array",
            items: { $ref: "#/components/schemas/RecipeSummary" },
          },
        },
      },
      Error: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          error: { type: "string", example: "invalid_api_key" },
          message: { type: "string" },
          docs: { type: "string", example: `${SITE_URL}/developers/authentication` },
        },
      },
      RateLimitError: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          error: { type: "string", example: "rate_limit_exceeded" },
          message: { type: "string" },
          plan: { type: "string", example: "free" },
          limit: { type: "integer", example: FREE_PLAN_DAILY_LIMIT },
          remaining: { type: "integer", example: 0 },
          reset_at: {
            type: "string",
            format: "date-time",
            example: "2026-12-15T00:00:00.000Z",
          },
          retry_after_seconds: { type: "integer", example: 86400 },
          docs: { type: "string", example: `${SITE_URL}/developers/guides/rate-limits` },
        },
      },
    },
  },
});
