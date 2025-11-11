import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Journal entries with sentiment analysis
export const journalEntries = mysqlTable("journal_entries", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }),
  content: text("content").notNull(),
  sentiment: varchar("sentiment", { length: 50 }), // positive, negative, neutral, mixed
  sentimentScore: varchar("sentimentScore", { length: 20 }), // confidence score as string
  emotions: text("emotions"), // JSON array of detected emotions
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type JournalEntry = typeof journalEntries.$inferSelect;
export type InsertJournalEntry = typeof journalEntries.$inferInsert;

// Mood analytics for tracking patterns over time
export const moodAnalytics = mysqlTable("mood_analytics", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  date: timestamp("date").notNull(),
  averageSentiment: varchar("averageSentiment", { length: 50 }),
  dominantEmotion: varchar("dominantEmotion", { length: 50 }),
  entryCount: int("entryCount").default(0),
  insights: text("insights"), // Generated insights for the day/week
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MoodAnalytic = typeof moodAnalytics.$inferSelect;
export type InsertMoodAnalytic = typeof moodAnalytics.$inferInsert;