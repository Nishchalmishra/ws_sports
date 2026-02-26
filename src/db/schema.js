import { integer, jsonb, pgEnum, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const matchStatusEnum = pgEnum("match_status", ["scheduled", "live", "finished"]);

export const matches = pgTable("matches", {
  id: serial("id").primaryKey(), // id INT AUTO_INCREMENT PRIMARY KEY
  sports: text("sports").notNull(), // sports VARCHAR(100) NOT NULL
  homeTeam: text("home_team").notNull(), // home_team VARCHAR(100) NOT NULL
  awayTeam: text("away_team").notNull(), // away_team VARCHAR(100) NOT NULL
  status: matchStatusEnum("status").notNull().default("scheduled"), // status ENUM('scheduled', 'live', 'finished') NOT NULL
  startTime: timestamp("start_time", { withTimezone: true }).notNull(), // startTime TIMESTAMP WITH TIME ZONE NOT NULL
  endTime: timestamp("end_time", { withTimezone: true }), // endTime TIMESTAMP WITH TIME ZONE
  homeScore: integer("home_score").notNull().default(0), // homeScore INT NOT NULL
  awayScore: integer("away_score").notNull().default(0), // awayScore INT NOT NULL
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(), // createdAt TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
});

export const commentary = pgTable("commentary", {
  id: serial("id").primaryKey(),
  matchId: integer("match_id")
    .notNull()
    .references(() => matches.id, { onDelete: "cascade", onUpdate: "cascade" }),
  minute: integer("minute").notNull(),
  sequence: integer("sequence").notNull(),
  period: text("period").notNull(),
  eventType: text("event_type").notNull(),
  actor: text("actor"),
  team: text("team"),
  message: text("message").notNull(),
  metadata: jsonb("metadata"),
  tags: text("tags")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
