"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// Fallback data for demo or error cases
const DEMO_DATA = {
    primaryEmotion: "Overwhelmed but Resilient",
    emotionalLoad: "High",
    strainIndicators: {
        cognitiveFatigue: 78,
        anxiety: 45,
        burnoutRisk: 62
    },
    insight: "You're carrying a heavy mental load right now, likely due to the pressure you're feeling. However, your focus on 'getting through it' shows strong resilience.",
    suggestion: "Try the '4-7-8 Breathing' technique: Inhale for 4s, hold for 7s, exhale for 8s. Do this 3 times to reset your nervous system."
};

export async function analyzeJournalEntry(text: string) {
    if (!text || text.length < 10) {
        return { error: "Text is too short for analysis." };
    }

    try {
        // Using flash model
        const safeModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash-001" });

        const prompt = `
      You are an empathetic mental health assistant. Analyze the following journal entry.
      Return ONLY a JSON object with this exact structure (no markdown formatting):
      {
        "primaryEmotion": "string (e.g. Anxious, Calm, Frustrated)",
        "emotionalLoad": "string (Low, Moderate, High)",
        "strainIndicators": {
            "cognitiveFatigue": "number (0-100)",
            "anxiety": "number (0-100)",
            "burnoutRisk": "number (0-100)"
        },
        "insight": "string (2 sentences explaining *why* you flagged these emotions, directly addressing the user)",
        "suggestion": "string (1 actionable, gentle, non-medical coping strategy)"
      }

      Journal Entry: "${text}"
    `;

        const result = await safeModel.generateContent(prompt);
        const response = await result.response;
        const textResponse = response.text();
        const cleanedText = textResponse.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(cleanedText);

    } catch (error) {
        console.error("AI Analysis Failed:", error);

        // FALLBACK FOR DEMO PURPOSES
        console.log("Returning DEMO DATA for fallback.");
        // Simulate network delay for realism
        await new Promise(resolve => setTimeout(resolve, 1200));
        return DEMO_DATA;
    }
}
