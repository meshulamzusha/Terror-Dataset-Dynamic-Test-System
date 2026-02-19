import express from "express"
import { updateScore } from "./result.controller.js"

const router = express.Router()

router.post("/result", updateScore)

export default router
