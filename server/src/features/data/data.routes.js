import express from "express"
import { get50rows } from "./data.controller.js"

const router = express.Router()

router.get("/data", get50rows)

export default router
