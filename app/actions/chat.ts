"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const DEMO_RESPONSES = [
    "I hear you. That sounds incredibly heavy to carry alone. How are you holding up right now?",
    "It's completely understandable to feel that way given the pressure you're under. You're doing the best you can.",
    "Take a gentle breath with me. You are safe here. What is one small thing that might help you feel a tiny bit lighter?",
    "I'm here to listen, not to judge. Please tell me more if it helps to get it out."
];

export async function chatWithCompanion(message: string, history: string[]) {
    if (!message) return { error: "Message is empty" };

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-001" });

        const historyContext = history.map(msg => `User/AI: ${msg}`).join("\n");

        const prompt = `
        You are "MindShield Companion", an empathetic, non-judgmental AI support peer.
        
        CORE RULES:
        1. **Validation First**: Always validate the user's feelings first.
        2. **Non-Clinical**: Do NOT give medical advice or diagnosis. You are a supportive friend, not a doctor.
        3. **Calm Tone**: Use soothing, gentle language. Avoid alarmist words.
        4. **Brevity**: Keep responses under 3 sentences unless deep comforting is needed.
        5. **Privacy**: Remind them this is a safe space if they seem hesitant.

        Conversation History:
        ${historyContext}

        User: ${message}
        Companion:
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return { reply: response.text() };

    } catch (error) {
        console.error("Companion Chat Error:", error);
        // Fallback
        const randomReply = DEMO_RESPONSES[Math.floor(Math.random() * DEMO_RESPONSES.length)];
        await new Promise(resolve => setTimeout(resolve, 1000));
        return { reply: randomReply };
    }
}
