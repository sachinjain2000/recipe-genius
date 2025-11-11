import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function Analytics() {
  const { data: moodData, isLoading: moodLoading } = trpc.analytics.getMoodData.useQuery({ days: 30 });
  const { data: emotionData, isLoading: emotionLoading } = trpc.analytics.getEmotionDistribution.useQuery();

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "#10b981"; // green
      case "negative":
        return "#f43f5e"; // rose
      default:
        return "#6b7280"; // gray
    }
  };

  const emotionColors = [
    "#14b8a6", // teal
    "#a855f7", // purple
    "#10b981", // green
    "#f59e0b", // amber
    "#f43f5e", // rose
    "#3b82f6", // blue
    "#ec4899", // pink
    "#8b5cf6", // violet
  ];

  const calculateStats = () => {
    if (!moodData || moodData.length === 0) return null;

    const totalEntries = moodData.reduce((sum, day) => sum + day.total, 0);
    const positiveCount = moodData.reduce((sum, day) => sum + day.positive, 0);
    const negativeCount = moodData.reduce((sum, day) => sum + day.negative, 0);
    const neutralCount = moodData.reduce((sum, day) => sum + day.neutral, 0);

    return {
      totalEntries,
      positivePercentage: ((positiveCount / totalEntries) * 100).toFixed(1),
      negativePercentage: ((negativeCount / totalEntries) * 100).toFixed(1),
      neutralPercentage: ((neutralCount / totalEntries) * 100).toFixed(1),
      averageEntriesPerDay: (totalEntries / moodData.length).toFixed(1),
    };
  };

  const stats = calculateStats();

  const sentimentDistribution = stats
    ? [
        { name: "Positive", value: parseFloat(stats.positivePercentage), color: "#10b981" },
        { name: "Negative", value: parseFloat(stats.negativePercentage), color: "#f43f5e" },
        { name: "Neutral", value: parseFloat(stats.neutralPercentage), color: "#6b7280" },
      ]
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-purple-50 to-blue-50">
      <div className="container py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Your Analytics</h1>
          <p className="text-muted-foreground">
            Understand your emotional patterns and track your mental wellness journey
          </p>
        </div>

        {stats && (
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Entries</CardDescription>
                <CardTitle className="text-3xl">{stats.totalEntries}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Positive Mood</CardDescription>
                <CardTitle className="text-3xl text-green-600">{stats.positivePercentage}%</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Negative Mood</CardDescription>
                <CardTitle className="text-3xl text-rose-600">{stats.negativePercentage}%</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Avg. Entries/Day</CardDescription>
                <CardTitle className="text-3xl">{stats.averageEntriesPerDay}</CardTitle>
              </CardHeader>
            </Card>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Mood Trends (Last 30 Days)</CardTitle>
              <CardDescription>Track your emotional patterns over time</CardDescription>
            </CardHeader>
            <CardContent>
              {moodLoading ? (
                <div className="flex justify-center items-center h-[300px]">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : moodData && moodData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={moodData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="date"
                      tickFormatter={(date) => new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    />
                    <YAxis />
                    <Tooltip
                      labelFormatter={(date) => new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="positive" stroke="#10b981" strokeWidth={2} name="Positive" />
                    <Line type="monotone" dataKey="negative" stroke="#f43f5e" strokeWidth={2} name="Negative" />
                    <Line type="monotone" dataKey="neutral" stroke="#6b7280" strokeWidth={2} name="Neutral" />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex justify-center items-center h-[300px] text-muted-foreground">
                  No data yet. Start journaling to see your mood trends!
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sentiment Distribution</CardTitle>
              <CardDescription>Overall emotional balance</CardDescription>
            </CardHeader>
            <CardContent>
              {moodLoading ? (
                <div className="flex justify-center items-center h-[300px]">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : sentimentDistribution.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={sentimentDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {sentimentDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex justify-center items-center h-[300px] text-muted-foreground">
                  No data yet. Start journaling to see your sentiment distribution!
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Emotion Distribution</CardTitle>
              <CardDescription>Most frequently detected emotions in your entries</CardDescription>
            </CardHeader>
            <CardContent>
              {emotionLoading ? (
                <div className="flex justify-center items-center h-[300px]">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : emotionData && emotionData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={emotionData.slice(0, 10)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="emotion" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" name="Frequency">
                      {emotionData.slice(0, 10).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={emotionColors[index % emotionColors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex justify-center items-center h-[300px] text-muted-foreground">
                  No emotion data yet. Keep journaling to build your emotional profile!
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
