// src/app.ts
import express from "express";
import authRoutes from "./routes/auth";
import uploadRoutes from "./routes/upload";
import fileRoutes from "./routes/files";

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/api", uploadRoutes);
app.use("/api/files", fileRoutes);

export default app;
