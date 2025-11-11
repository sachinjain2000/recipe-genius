import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChefHat, Sparkles, BookOpen, Heart, Clock, Utensils } from "lucide-react";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-green-50 py-20">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-primary/10 p-4">
                <ChefHat className="h-16 w-16 text-primary" />
              </div>
            </div>
            
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Welcome to <span className="text-primary">RecipeGenius</span>
            </h1>
            
            <p className="mb-8 text-xl text-muted-foreground">
              Your AI-powered culinary companion. Transform your ingredients into delicious recipes 
              with the magic of Qwen2.5 AI technology.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              {isAuthenticated ? (
                <>
                  <Link href="/generate">
                    <Button size="lg" className="w-full sm:w-auto">
                      <Sparkles className="mr-2 h-5 w-5" />
                      Generate Recipe
                    </Button>
                  </Link>
                  <Link href="/recipes">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                      <BookOpen className="mr-2 h-5 w-5" />
                      My Recipes
                    </Button>
                  </Link>
                </>
              ) : (
                <a href={getLoginUrl()}>
                  <Button size="lg" className="w-full sm:w-auto">
                    <ChefHat className="mr-2 h-5 w-5" />
                    Get Started
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute left-10 top-20 h-32 w-32 rounded-full bg-orange-200/30 blur-3xl"></div>
        <div className="absolute right-10 bottom-20 h-40 w-40 rounded-full bg-green-200/30 blur-3xl"></div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
              Cook Smarter, Not Harder
            </h2>
            <p className="text-lg text-muted-foreground">
              RecipeGenius uses advanced AI to create personalized recipes based on what you have
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">AI-Powered Generation</h3>
                <p className="text-muted-foreground">
                  Qwen2.5-0.5B creates unique recipes tailored to your ingredients and preferences in seconds
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <Utensils className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Dietary Preferences</h3>
                <p className="text-muted-foreground">
                  Vegan, gluten-free, keto, or any dietary restriction - we've got you covered
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100">
                  <Clock className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Time-Conscious</h3>
                <p className="text-muted-foreground">
                  Set your cooking time limit and get recipes that fit your schedule
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                  <Heart className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Save Favorites</h3>
                <p className="text-muted-foreground">
                  Build your personal cookbook by saving and rating your favorite recipes
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                  <BookOpen className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Recipe Library</h3>
                <p className="text-muted-foreground">
                  Access all your generated recipes anytime, with detailed instructions
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                  <ChefHat className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Multiple Cuisines</h3>
                <p className="text-muted-foreground">
                  Explore Italian, Asian, Mexican, and more - all from your pantry
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 py-16 text-white">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Ready to Cook Something Amazing?
            </h2>
            <p className="mb-8 text-lg text-orange-50">
              Join thousands of home cooks discovering new recipes every day
            </p>
            {!isAuthenticated && (
              <a href={getLoginUrl()}>
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-orange-50">
                  <ChefHat className="mr-2 h-5 w-5" />
                  Start Cooking Now
                </Button>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container">
          <div className="text-center text-sm text-muted-foreground">
            <p>Powered by Qwen2.5-0.5B • Built with ❤️ for food lovers</p>
            <p className="mt-2">© 2024 RecipeGenius. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
