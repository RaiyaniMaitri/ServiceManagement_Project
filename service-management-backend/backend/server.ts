import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import statsRoutes from "./routes/statsRoutes";
import mastersRoutes from "./routes/mastersRoutes";
import requestsRoutes from "./routes/requestsRoutes";
// Import other routes here...

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Main Routes
app.use("/api/dashboard/stats", statsRoutes);
app.use("/api/masters", mastersRoutes);
app.use("/api/requests", requestsRoutes);

// More routes could go here...

app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "Service Management Backend" });
});

app.listen(PORT, () => {
    console.log(`Backend Server is running on http://localhost:${PORT}`);
});
