import { MATCH_STATUS } from "../validation/matches.js";

export function getMatchStatus(startTime, endTime, now = new Date()) {
    
    const start = new Date(startTime);
    const end = new Date(endTime);

    if(Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        return null
    }

    if (now < start) {
        return MATCH_STATUS.SCHEDULED
    }

    if (now >= end) {
        return MATCH_STATUS.FINISHED
    }

    return MATCH_STATUS.LIVE

}

export async function syncMatchStatus(match, updateStatus) {
    
    const nextStatus = getMatchStatus(match.startTime, match.endTime)
    if (nextStatus !== match.status) {
        await updateStatus(match.id, nextStatus)
    }

    if (nextStatus === MATCH_STATUS.FINISHED) {
        await updateStatus(match.id, MATCH_STATUS.FINISHED)
    }

    return nextStatus


}