import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  journal: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserJournalEntries(ctx.user.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          title: z.string().optional(),
          content: z.string().min(1),
        })
      )
      .mutation(async ({ ctx, input }) => {
        // Analyze sentiment using Python script
        let sentiment = "neutral";
        let sentimentScore = "0.0";
        let emotions = "[]";

        try {
          const { stdout } = await execAsync(
            `python3 server/sentiment_analysis.py ${JSON.stringify(input.content)}`
          );
          const analysis = JSON.parse(stdout);
          sentiment = analysis.sentiment;
          sentimentScore = analysis.score.toString();
          emotions = JSON.stringify(analysis.emotions);
        } catch (error) {
          console.error("Sentiment analysis failed:", error);
        }

        await db.createJournalEntry({
          userId: ctx.user.id,
          title: input.title,
          content: input.content,
          sentiment,
          sentimentScore,
          emotions,
        });

        return { success: true, sentiment, emotions: JSON.parse(emotions) };
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const entry = await db.getJournalEntryById(input.id);
        if (!entry || entry.userId !== ctx.user.id) {
          throw new Error("Entry not found or unauthorized");
        }
        await db.deleteJournalEntry(input.id);
        return { success: true };
      }),

    analyzeSentiment: protectedProcedure
      .input(z.object({ text: z.string() }))
      .mutation(async ({ input }) => {
        try {
          const { stdout } = await execAsync(
            `python3 server/sentiment_analysis.py ${JSON.stringify(input.text)}`
          );
          return JSON.parse(stdout);
        } catch (error) {
          console.error("Sentiment analysis failed:", error);
          return { sentiment: "neutral", score: 0, emotions: [] };
        }
      }),
  }),

  analytics: router({
    getMoodData: protectedProcedure
      .input(z.object({ days: z.number().default(30) }))
      .query(async ({ ctx, input }) => {
        const entries = await db.getUserJournalEntries(ctx.user.id, 1000);
        
        // Group by date and calculate daily sentiment
        const dailyData = new Map<string, { positive: number; negative: number; neutral: number; total: number }>();
        
        entries.forEach((entry) => {
          const date = entry.createdAt.toISOString().split("T")[0];
          if (!dailyData.has(date)) {
            dailyData.set(date, { positive: 0, negative: 0, neutral: 0, total: 0 });
          }
          const day = dailyData.get(date)!;
          day.total++;
          if (entry.sentiment === "positive") day.positive++;
          else if (entry.sentiment === "negative") day.negative++;
          else day.neutral++;
        });

        return Array.from(dailyData.entries())
          .map(([date, data]) => ({
            date,
            ...data,
            dominantSentiment:
              data.positive > data.negative && data.positive > data.neutral
                ? "positive"
                : data.negative > data.positive && data.negative > data.neutral
                ? "negative"
                : "neutral",
          }))
          .sort((a, b) => a.date.localeCompare(b.date))
          .slice(-input.days);
      }),

    getEmotionDistribution: protectedProcedure.query(async ({ ctx }) => {
      const entries = await db.getUserJournalEntries(ctx.user.id, 1000);
      const emotionCounts = new Map<string, number>();

      entries.forEach((entry) => {
        try {
          const emotions = JSON.parse(entry.emotions || "[]");
          emotions.forEach((emotion: string) => {
            emotionCounts.set(emotion, (emotionCounts.get(emotion) || 0) + 1);
          });
        } catch (e) {
          // Skip invalid JSON
        }
      });

      return Array.from(emotionCounts.entries())
        .map(([emotion, count]) => ({ emotion, count }))
        .sort((a, b) => b.count - a.count);
    }),
  }),
});

export type AppRouter = typeof appRouter;
