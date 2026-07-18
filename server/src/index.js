import "dotenv/config";
import express from "express";
import cors from "cors";
import routes from "./routes";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", routes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ PathSaathi AI Server running on http://localhost:${PORT}`);
    console.log(`🔑 Gemini API Key: ${process.env.GEMINI_API_KEY ? "Loaded ✓" : "NOT SET (using mock data)"}`);
});
//# sourceMappingURL=index.js.map