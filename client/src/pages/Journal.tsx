import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Loader2, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Journal() {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentSentiment, setCurrentSentiment] = useState<any>(null);

  const utils = trpc.useUtils();
  const { data: entries, isLoading } = trpc.journal.list.useQuery();

  const createMutation = trpc.journal.create.useMutation({
    onSuccess: () => {
      toast.success("Journal entry saved!");
      setTitle("");
      setContent("");
      setCurrentSentiment(null);
      utils.journal.list.invalidate();
      utils.analytics.getMoodData.invalidate();
      utils.analytics.getEmotionDistribution.invalidate();
    },
    onError: (error) => {
      toast.error(`Failed to save entry: ${error.message}`);
    },
  });

  const deleteMutation = trpc.journal.delete.useMutation({
    onSuccess: () => {
      toast.success("Entry deleted");
      utils.journal.list.invalidate();
      utils.analytics.getMoodData.invalidate();
      utils.analytics.getEmotionDistribution.invalidate();
    },
  });

  const analyzeMutation = trpc.journal.analyzeSentiment.useMutation({
    onSuccess: (data) => {
      setCurrentSentiment(data);
      setIsAnalyzing(false);
    },
    onError: () => {
      setIsAnalyzing(false);
    },
  });

  const handleAnalyze = () => {
    if (content.trim().length < 10) {
      toast.error("Write at least 10 characters to analyze sentiment");
      return;
    }
    setIsAnalyzing(true);
    analyzeMutation.mutate({ text: content });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      toast.error("Please write something in your journal");
      return;
    }
    createMutation.mutate({ title: title || undefined, content });
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-600 bg-green-50";
      case "negative":
        return "text-rose-600 bg-rose-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getSentimentEmoji = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "😊";
      case "negative":
        return "😔";
      default:
        return "😐";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-purple-50 to-blue-50">
      <div className="container py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Your Journal</h1>
          <p className="text-muted-foreground">
            Express your thoughts and feelings. Our AI will help you understand your emotional patterns.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>New Entry</CardTitle>
                <CardDescription>Write about your day, thoughts, or feelings</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title (optional)</Label>
                    <Input
                      id="title"
                      placeholder="Give your entry a title..."
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="content">Your Thoughts</Label>
                    <Textarea
                      id="content"
                      placeholder="How are you feeling today? What's on your mind?"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      rows={8}
                      className="resize-none"
                    />
                  </div>

                  {currentSentiment && (
                    <Card className={`border-2 ${getSentimentColor(currentSentiment.sentiment)}`}>
                      <CardContent className="pt-4">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{getSentimentEmoji(currentSentiment.sentiment)}</span>
                          <div>
                            <p className="font-semibold capitalize">{currentSentiment.sentiment} Sentiment</p>
                            <p className="text-sm text-muted-foreground">
                              Confidence: {(currentSentiment.score * 100).toFixed(1)}%
                            </p>
                            {currentSentiment.emotions && currentSentiment.emotions.length > 0 && (
                              <p className="text-sm mt-1">
                                Emotions: {currentSentiment.emotions.join(", ")}
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAnalyze}
                      disabled={isAnalyzing || content.trim().length < 10}
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-4 w-4" />
                          Analyze Sentiment
                        </>
                      )}
                    </Button>
                    <Button type="submit" disabled={createMutation.isPending} className="flex-1">
                      {createMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Entry"
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Entries</CardTitle>
                <CardDescription>Your latest journal entries</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : entries && entries.length > 0 ? (
                  <div className="space-y-3 max-h-[600px] overflow-y-auto">
                    {entries.slice(0, 10).map((entry) => (
                      <Card key={entry.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="pt-4">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex-1">
                              {entry.title && (
                                <p className="font-semibold text-sm mb-1">{entry.title}</p>
                              )}
                              <p className="text-xs text-muted-foreground">
                                {new Date(entry.createdAt).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{getSentimentEmoji(entry.sentiment || "neutral")}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteMutation.mutate({ id: entry.id })}
                                disabled={deleteMutation.isPending}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </div>
                          <p className="text-sm line-clamp-2 text-muted-foreground">{entry.content}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No entries yet. Start writing!</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
