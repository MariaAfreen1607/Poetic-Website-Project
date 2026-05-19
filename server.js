import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

console.log("🔧 Loading dotenv...");
dotenv.config();

// 1) Check API key (this matches the doc: GEMINI_API_KEY env var)
console.log("🔧 Checking API key...");
if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY is missing! Put it in your .env file.");
  process.exit(1);
}
console.log("✅ API key found");

// 2) Create Express app
console.log("🔧 Creating Express app...");
const app = express();
app.use(bodyParser.json());
app.use(express.static(".")); // serves index.html in this folder

// 3) Set up Gemini client (this is what the docs are talking about)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// you can change model name later if you want
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

app.post("/generate", async (req, res) => {
    // We expect the frontend to send: { task, userInput, language }
    const { task, userInput, language } = req.body;
    console.log("received task:", task);

    try {
        let prompt = "";

        // OPTION 1: Mood Poetry (The Original)
        if (task === "poem") {
            prompt = `Write a short ${language} poem (4-5 lines) about feeling ${userInput}.`;
        } 
        // OPTION 2: The Style Mimic (Boring -> Literary)
        else if (task === "rewrite") {
            prompt = `Rewrite the following boring sentence as if it were a profound quote from a classic piece of literature in ${language}. 
            The boring sentence is: "${userInput}"`;
        } 
        // OPTION 3: The Book Recommender
        else if (task === "recommend") {
            prompt = `I am looking for a book recommendation. The vibe I want is: "${userInput}". 
            Recommend 2 books in ${language} that match this specific feeling. 
            For each, give the Title, Author, and 1 short sentence on why it fits.`;
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ result: text });
        
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Something went wrong!" });
    }
});

// 5) Start server (no more crashing on errors)
console.log("🔧 Starting server on port 3000...");
const server = app.listen(3000, () => {
  console.log("✨ Server running on http://localhost:3000");
});

server.on("error", (err) => {
  console.error("💥 Server error:", err);
  if (err.code === "EADDRINUSE") {
    console.error("Port 3000 is already in use!");
  }
});


// lsof -ti:3000 | xargs kill -9
// node server.js