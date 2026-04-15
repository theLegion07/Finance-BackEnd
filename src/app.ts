import express from "express"
import { Request , Response } from "express";
import userRoutes from "./routes/user.routes"
import authRoutes from "./routes/auth.routes";
import dashboard from "./routes/dashboard.routes"
const app = express();
import recordRoutes from "./routes/record.routes"
app.use(express.json());
app.use("/api/auth",authRoutes)
app.use("/api/users",userRoutes)
app.use("/api/records",recordRoutes)
app.use("/api/dashboard",dashboard)
app.get("/",(req:Request , res:Response) => {
  res.send("API IS RUNNING")
})

export default app ;