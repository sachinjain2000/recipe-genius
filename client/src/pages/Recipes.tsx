import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { BookOpen, Clock, Users, Star, Heart, Trash2, ChefHat } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

export default function Recipes() {
  const { isAuthenticated } = useAuth();
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const utils = trpc.useUtils();

  const { data: recipes, isLoading } = trpc.recipes.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const toggleFavoriteMutation = trpc.recipes.toggleFavorite.useMutation({
    onSuccess: () => {
      utils.recipes.list.invalidate();
      toast.success("Recipe updated");
    },
  });

  const rateMutation = trpc.recipes.rate.useMutation({
    onSuccess: () => {
      utils.recipes.list.invalidate();
      if (selectedRecipe) {
        const updated = recipes?.find((r) => r.id === selectedRecipe.id);
        if (updated) setSelectedRecipe(updated);
      }
      toast.success("Rating saved");
    },
  });

  const deleteMutation = trpc.recipes.delete.useMutation({
    onSuccess: () => {
      utils.recipes.list.invalidate();
      setSelectedRecipe(null);
      toast.success("Recipe deleted");
    },
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardHeader>
            <CardTitle>Authentication Required</CardTitle>
            <CardDescription>Please log in to view your recipes</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-green-50 py-12">
      <div className="container max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              <BookOpen className="inline-block mr-2 h-10 w-10 text-primary" />
              My Recipe Collection
            </h1>
            <p className="text-lg text-muted-foreground">
              {recipes?.length || 0} recipes in your cookbook
            </p>
          </div>
          <Link href="/generate">
            <Button size="lg">
              <ChefHat className="mr-2 h-5 w-5" />
              Generate New Recipe
            </Button>
          </Link>
        </div>

        {!recipes || recipes.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <ChefHat className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No recipes yet</h3>
              <p className="text-muted-foreground mb-6">
                Start by generating your first AI-powered recipe
              </p>
              <Link href="/generate">
                <Button>Generate Your First Recipe</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <Card
                key={recipe.id}
                className="hover:shadow-lg transition-all cursor-pointer group"
                onClick={() => setSelectedRecipe(recipe)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {recipe.title}
                    </CardTitle>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavoriteMutation.mutate({
                          id: recipe.id,
                          isFavorite: !recipe.isFavorite,
                        });
                      }}
                      className="text-muted-foreground hover:text-red-500 transition-colors"
                    >
                      <Heart
                        className={`h-5 w-5 ${recipe.isFavorite ? "fill-red-500 text-red-500" : ""}`}
                      />
                    </button>
                  </div>
                  <CardDescription className="line-clamp-2">{recipe.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <Badge className={getDifficultyColor(recipe.difficulty)}>
                        {recipe.difficulty}
                      </Badge>
                      {recipe.cuisine && (
                        <Badge variant="outline">{recipe.cuisine}</Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{recipe.cookingTime} min</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{recipe.servings} servings</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= recipe.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Recipe Detail Dialog */}
        <Dialog open={!!selectedRecipe} onOpenChange={() => setSelectedRecipe(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selectedRecipe && (
              <>
                <DialogHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <DialogTitle className="text-2xl mb-2">{selectedRecipe.title}</DialogTitle>
                      <DialogDescription>{selectedRecipe.description}</DialogDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Are you sure you want to delete this recipe?")) {
                          deleteMutation.mutate({ id: selectedRecipe.id });
                        }
                      }}
                    >
                      <Trash2 className="h-5 w-5 text-destructive" />
                    </Button>
                  </div>
                </DialogHeader>

                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getDifficultyColor(selectedRecipe.difficulty)}>
                      {selectedRecipe.difficulty}
                    </Badge>
                    {selectedRecipe.cuisine && (
                      <Badge variant="outline">{selectedRecipe.cuisine}</Badge>
                    )}
                    {selectedRecipe.dietaryTags?.map((tag: string) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <span>{selectedRecipe.cookingTime} minutes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-muted-foreground" />
                      <span>{selectedRecipe.servings} servings</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Rate this recipe</h3>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() =>
                            rateMutation.mutate({ id: selectedRecipe.id, rating: star })
                          }
                          className="hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= selectedRecipe.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Ingredients</h3>
                    <ul className="space-y-2">
                      {selectedRecipe.ingredients?.map((ing: any, idx: number) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary">•</span>
                          <span>
                            {ing.quantity} {ing.unit} {ing.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Instructions</h3>
                    <ol className="space-y-3">
                      {selectedRecipe.instructions?.map((instruction: string, idx: number) => (
                        <li key={idx} className="flex gap-3">
                          <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                            {idx + 1}
                          </span>
                          <span className="flex-1 pt-0.5">{instruction}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
