import express, { Router } from "express";
import Thread from "../models/thread.js";
import getOpenAIResponse from "../utils/openai.js";

const router = express.Router();
// Test Route
router.post("/test", async (req, res) => {
    try {
        const thread = new Thread({
            threadId: "xyz999",
            title: " Testing New Thread 2"
        });
        const response= await thread.save();
        res.send(response);
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Failed to Save in DB" });

    }

});
router.get("/thread", async (req, res) => {
    try {
        const threads = await Thread.find().sort({ updatedAt: -1 });
        // descending order of UpdatedAt
        res.json(threads);
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Failed to Fetch threads" })

    }
});


router.get("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;
    try {
        const thread = await Thread.findOne({ threadId });
        if (!thread) {
            res.status(404).json({ error: "Thread not found" });
            return;
        }
    res.json(thread.messages);
   }
    catch(error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Failed to Fetch chat" })

    }
});


router.delete("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;
    try {
        const deleteThread = await Thread.findOneAndDelete({ threadId });
        if (!deleteThread) {
            res.status(404).json({ error: "Thread not found" });
            return;
        }
        res.status(200).json({ message: "Thread deleted successfully" })
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Failed to delete thread" })  
    }
});

router.post("/chat", async (req, res) => {
    const { threadId, message } = req.body;

    if(!threadId || !message) {
        res.status(400).json({ error: "threadId and message are required" });
        return;
    }
    try {
        const thread = await Thread.findOne({ threadId });
        if (!thread) {
            thread = new Thread({
                threadId,
                title: message,
                messages: [{ role: "user", content: message }]
            });
        }
        else {
            thread.messages.push({ role: "user", content: message });
        }

        const aiResponse = await getOpenAIResponse(req.body.message);


        thread.messages.push({ role: "assistant", content: aiResponse }); // add AI response to thread
        thread.updatedAt = Date.now();
        await thread.save();


        res.json({ reply: aiResponse });  // frontend only needs the AI's reply
    }
    catch (error) {
        console.log("Error:", error);
        res.status(500).json({ error: "Something went wrong"

         });
    }   

});
export default router;


        

        
