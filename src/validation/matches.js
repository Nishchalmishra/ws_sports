import { iso, z } from "zod";

const nonEmptyString = z.string().trim().min(1);
const nonNegativeInt = z.coerce.number().int().min(0);

export const listMatchesQuerySchema = z.object({
  limit: z.coerce.number().int().positive().max(100).optional(),
});

export const MATCH_STATUS = {
  SCHEDULED: "scheduled",
  LIVE: "live",
  FINISHED: "finished",
};

const isoDateString = z.string().refine((val)=> !isNaN(Date.parse(val)), {
  message: "must be a valid ISO date string",
});

export const matchIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const createMatchSchema = z
  .object({
    sports: nonEmptyString,
    homeTeam: nonEmptyString,
    awayTeam: nonEmptyString,
    startTime: isoDateString,
    endTime: isoDateString,
    homeScore: nonNegativeInt.optional(),
    awayScore: nonNegativeInt.optional(),
  })
  .superRefine((value, ctx) => {
    const start = new Date(value.startTime);
    const end = new Date(value.endTime);

    if (end <= start) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "endTime must be after startTime",
        path: ["endTime"],
      });
    }
  });

export const updateScoreSchema = z.object({
  homeScore: nonNegativeInt,
  awayScore: nonNegativeInt,
});
