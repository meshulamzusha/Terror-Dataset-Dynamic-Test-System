import express from "express";
import cors from "cors";

import dataRoutes from "./features/data/data.routes.js"
import resultRoutes from "./features/result/result.routes.js"

const app = express();

app.use(express.json(), cors());

app.use("/api", dataRoutes);
app.use("/api", resultRoutes)

export default app;
