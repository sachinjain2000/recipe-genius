import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { spawn } from "child_process";
import path from "path";

// Helper function to call Python recipe generator
async function generateRecipeWithAI(input: {
  ingredients: string[];
  dietaryRestrictions?: string[];
  cuisine?: string;
  difficulty?: string;
  cookingTime?: number;
}): Promise<any> {
  return new Promise((resolve, reject) => {
    const pythonScript = path.join(process.cwd(), 'server', 'recipe_generator.py');
    const inputJson = JSON.stringify(input);
    
    const pythonProcess = spawn('python3', [pythonScript, inputJson]);
    
    let stdout = '';
    let stderr = '';
    
    pythonProcess.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    pythonProcess.stderr.on('data', (data) => {
      stderr += data.toString();
    });
    
    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        console.error('Python script error:', stderr);
        reject(new Error(`Recipe generation failed: ${stderr}`));
        return;
      }
      
      try {
        const result = JSON.parse(stdout);
        resolve(result);
      } catch (error) {
        reject(new Error('Failed to parse recipe JSON'));
      }
    });
  });
}

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  recipes: router({
    // Generate a new recipe using AI
    generate: protectedProcedure
      .input(z.object({
        ingredients: z.array(z.string()).min(1, "At least one ingredient is required"),
        dietaryRestrictions: z.array(z.string()).optional(),
        cuisine: z.string().optional(),
        difficulty: z.enum(["easy", "medium", "hard"]).optional(),
        cookingTime: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const startTime = Date.now();
        
        try {
          // Generate recipe using Qwen2.5
          const generatedRecipe = await generateRecipeWithAI({
            ingredients: input.ingredients,
            dietaryRestrictions: input.dietaryRestrictions,
            cuisine: input.cuisine,
            difficulty: input.difficulty,
            cookingTime: input.cookingTime,
          });
          
          // Save to database
          const recipe = await db.createRecipe({
            userId: ctx.user.id,
            title: generatedRecipe.title,
            description: generatedRecipe.description,
            ingredients: generatedRecipe.ingredients,
            instructions: generatedRecipe.instructions,
            cookingTime: generatedRecipe.cookingTime,
            servings: generatedRecipe.servings,
            difficulty: generatedRecipe.difficulty || input.difficulty || "medium",
            cuisine: generatedRecipe.cuisine || input.cuisine,
            dietaryTags: generatedRecipe.dietaryTags || input.dietaryRestrictions,
            rating: 0,
            isFavorite: 0,
          });
          
          // Log generation for analytics
          const generationTime = Date.now() - startTime;
          await db.logRecipeGeneration({
            userId: ctx.user.id,
            prompt: `Generate recipe with: ${input.ingredients.join(', ')}`,
            inputIngredients: input.ingredients,
            dietaryRestrictions: input.dietaryRestrictions,
            cuisinePreference: input.cuisine,
            generatedRecipeId: recipe.id,
            generationTime,
          });
          
          return recipe;
        } catch (error) {
          console.error('Recipe generation error:', error);
          throw new Error('Failed to generate recipe. Please try again.');
        }
      }),

    // Get all user recipes
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserRecipes(ctx.user.id);
    }),

    // Get a single recipe by ID
    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getRecipeById(input.id);
      }),

    // Get favorite recipes
    favorites: protectedProcedure.query(async ({ ctx }) => {
      return db.getFavoriteRecipes(ctx.user.id);
    }),

    // Toggle favorite status
    toggleFavorite: protectedProcedure
      .input(z.object({
        id: z.number(),
        isFavorite: z.boolean(),
      }))
      .mutation(async ({ input }) => {
        await db.updateRecipe(input.id, {
          isFavorite: input.isFavorite ? 1 : 0,
        });
        return { success: true };
      }),

    // Rate a recipe
    rate: protectedProcedure
      .input(z.object({
        id: z.number(),
        rating: z.number().min(0).max(5),
      }))
      .mutation(async ({ input }) => {
        await db.updateRecipe(input.id, {
          rating: input.rating,
        });
        return { success: true };
      }),

    // Delete a recipe
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteRecipe(input.id);
        return { success: true };
      }),
  }),

  ingredients: router({
    // Add ingredient to user's pantry
    add: protectedProcedure
      .input(z.object({
        ingredientName: z.string().min(1),
        quantity: z.string().optional(),
        unit: z.string().optional(),
        category: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return db.addUserIngredient({
          userId: ctx.user.id,
          ingredientName: input.ingredientName,
          quantity: input.quantity,
          unit: input.unit,
          category: input.category,
        });
      }),

    // Get all user ingredients
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserIngredients(ctx.user.id);
    }),

    // Delete an ingredient
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteUserIngredient(input.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
