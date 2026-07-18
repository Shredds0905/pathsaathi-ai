import { Router } from "express";
import { generateLearningPath, chatWithMentor } from "../services/ai.service";
const router = Router();
router.get("/status", (req, res) => {
    res.json({ status: "ok", message: "PathSaathi AI API is running" });
});
router.post("/onboarding", async (req, res) => {
    try {
        const data = req.body;
        const roadmap = await generateLearningPath(data);
        res.json(roadmap);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to generate learning path" });
    }
});
router.post("/chat", async (req, res) => {
    try {
        const { message, history } = req.body;
        if (!message) {
            res.status(400).json({ error: "Message is required" });
            return;
        }
        const result = await chatWithMentor(message, history || []);
        res.json(result);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Chat failed" });
    }
});
export default router;
//# sourceMappingURL=index.js.map