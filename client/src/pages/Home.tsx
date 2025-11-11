import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { APP_TITLE, getLoginUrl } from "@/const";
import { BarChart3, BookOpen, Brain, Heart, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-purple-50 to-blue-50">
        <div className="container py-16">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-5xl font-bold text-foreground mb-4">
              Welcome to {APP_TITLE}
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Your AI-powered companion for mental wellness and emotional self-awareness
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/journal">
                <Button size="lg" className="text-lg">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Start Journaling
                </Button>
              </Link>
              <Link href="/analytics">
                <Button size="lg" variant="outline" className="text-lg">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  View Analytics
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                    <Brain className="h-6 w-6 text-teal-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">AI Sentiment Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    Understand your emotions with real-time AI-powered sentiment detection
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Track Your Patterns</h3>
                  <p className="text-sm text-muted-foreground">
                    Visualize mood trends and identify emotional patterns over time
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Privacy First</h3>
                  <p className="text-sm text-muted-foreground">
                    Your data stays private. All AI processing happens securely
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-purple-50 to-blue-50">
      <div className="container py-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">AI-Powered Mental Wellness</span>
          </div>
          <h1 className="text-6xl font-bold text-foreground mb-6">
            Understand Your Mind,<br />Transform Your Life
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            MindfulJournal uses advanced AI sentiment analysis to help you track your emotional patterns,
            gain self-awareness, and improve your mental well-being through intelligent journaling.
          </p>
          <Button size="lg" className="text-lg" asChild>
            <a href={getLoginUrl()}>
              Get Started Free
            </a>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                  <Brain className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="font-semibold mb-2">Real-time Sentiment Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Powered by DistilBERT, analyze emotions as you write
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Visual Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  Beautiful charts showing your emotional journey
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Pattern Recognition</h3>
                <p className="text-sm text-muted-foreground">
                  Identify triggers and emotional trends over time
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Privacy Focused</h3>
                <p className="text-sm text-muted-foreground">
                  Your thoughts are yours. Secure and private.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Why Mental Health Journaling?</h2>
          <p className="text-muted-foreground mb-6">
            Research shows that journaling can reduce stress, improve mood, and increase self-awareness.
            With AI-powered sentiment analysis, you gain deeper insights into your emotional patterns,
            helping you make informed decisions about your mental wellness journey.
          </p>
        </div>
      </div>
    </div>
  );
}
