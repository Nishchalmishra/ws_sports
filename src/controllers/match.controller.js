import { db } from "../db/db.js"
import {matches} from "../db/schema.js"
import { getMatchStatus } from "../utils/match-status.js";
import { createMatchSchema, listMatchesQuerySchema } from "../validation/matches.js";
// import {broadCastMatchCreated} from "../ws/server.js"

export const healthCheck = (req, res) => {
    res.status(200).json({ message: "OK" });
};

export const createMatch = async(req, res) => {

    const parsed = createMatchSchema.safeParse(req.body);

    console.log(parsed)
    
    if (!parsed.success) {
        res.status(400).json({ message: "Bad request" });
        return;
    }
    
    const { data: { startTime, endTime, homeScore, awayScore } } = parsed
    console.log(parsed.data)

    try {
        
        const [event] = await db.insert(matches).values({
            ...parsed.data,
            startTime: new Date(startTime),
            endTime: new Date(endTime),
            homeScore: homeScore ?? 0,
            awayScore: awayScore ?? 0,
            status: getMatchStatus(startTime, endTime)
        }).returning();

        if(res.app.locals.broadCastMatchCreated) {
            res.app.locals.broadCastMatchCreated(event);
        }

        res.status(201).json({data:event});

    } catch (error) {
        console.log(error.message)
        res.status(500).json({ message: "Internal server error"});
        return;
    }

   
};

export const listMatch = async (req, res) => {
    
    const pared = listMatchesQuerySchema.safeParse(req.query);

    if (!pared.success) {
        res.status(400).json({ message: "Bad request"});
        return;
    }

    const limit = Math.min(pared.data.limit ?? 10, 100);

    try {
        const match = await db
            .select()
            .from(matches)
            .orderBy(matches.createdAt, { ascending: false })
            .limit(limit);
        res.status(200).json({data: match});
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error"});
    }
}