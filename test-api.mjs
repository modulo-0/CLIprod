import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

async function testGemini() {
  if (!process.env.GEMINI_API_KEY) {
    console.error("❌ Erreur : GEMINI_API_KEY manquante dans .env");
    return;
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

  console.log("🤖 Test de l'API Gemini en cours...");
  
  try {
    const result = await model.generateContent("Explique-moi brièvement le théorème de Shannon en réseaux.");
    console.log("✅ Réponse reçue :");
    console.log(result.response.text());
  } catch (error) {
    console.error("❌ Erreur lors de l'appel API :", error.message);
  }
}

testGemini();
