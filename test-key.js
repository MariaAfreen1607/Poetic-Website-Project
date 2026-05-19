import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Test with the simplest model name
async function testModel() {
  try {
    console.log("Testing gemini-pro...");
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent("Say hello");
    const response = await result.response;
    console.log("✅ gemini-pro works:", response.text());
  } catch (err) {
    console.error("❌ gemini-pro failed:", err.message);
  }

  try {
    console.log("\nTesting models/gemini-1.5-flash...");
    const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });
    const result = await model.generateContent("Say hello");
    const response = await result.response;
    console.log("✅ models/gemini-1.5-flash works:", response.text());
  } catch (err) {
    console.error("❌ models/gemini-1.5-flash failed:", err.message);
  }

  try {
    console.log("\nTesting gemini-1.5-flash-latest...");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    const result = await model.generateContent("Say hello");
    const response = await result.response;
    console.log("✅ gemini-1.5-flash-latest works:", response.text());
  } catch (err) {
    console.error("❌ gemini-1.5-flash-latest failed:", err.message);
  }
}

testModel();