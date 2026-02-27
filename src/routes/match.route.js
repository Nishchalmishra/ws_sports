import { Router } from "express"
import { healthCheck, createMatch, listMatch } from "../controllers/match.controller.js"


const router = Router()

router.route('/health').get(healthCheck)
router.route('/').get(listMatch)
router.route('/').post(createMatch)

export default router