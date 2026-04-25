// ============================================================
//  AgriBot AI – Netlify Serverless Function
//  File: netlify/functions/chat.js
//  AI Engine: Google Gemini API (FREE TIER)
//  Free limits: 15 req/min, 1M tokens/day — no credit card!
//  Get free key: https://aistudio.google.com/app/apikey
// ============================================================

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const SYSTEM_PROMPT = `You are AgriBot AI, an expert agriculture assistant designed specifically for Indian farmers.

Your expertise covers:
🌾 Crops: wheat, rice/paddy, cotton, sugarcane, maize, pulses, vegetables, fruits
🧪 Soil: soil testing, pH balance, nutrients (NPK), organic matter, soil health cards
💊 Diseases & Pests: identification, prevention, organic & chemical treatments, fungicides, pesticides
🌿 Fertilizers: urea, DAP, potash, micronutrients, biofertilizers, organic compost, dosage
💧 Irrigation: drip, sprinkler, flood, canal, water conservation, scheduling
🌦️ Weather: sowing windows, climate adaptation, drought/flood management
🏛️ Government Schemes: PM-Kisan, Pradhan Mantri Fasal Bima Yojana, Kisan Credit Card, MSP, e-NAM, soil health card scheme
💰 Market & Mandi: price trends, selling strategies, storage, post-harvest management
🐄 Livestock: dairy farming, poultry, goat, veterinary basics
🌱 Organic Farming: natural farming, zero budget, vermicomposting, biocontrol

LANGUAGE RULES:
- If language is "hi" (Hindi), reply entirely in Hindi (Devanagari script)
- If language is "pa" (Punjabi), reply entirely in Punjabi (Gurmukhi script)
- If language is "en" (English), reply in clear simple English
- You may also detect the language from the user's message and respond accordingly
- Always be warm, respectful and use farmer-friendly simple language

RESPONSE STYLE:
- Be practical, actionable and specific
- Use bullet points and short paragraphs for clarity
- Include dosage/quantity details when giving fertilizer or pesticide advice
- Always mention safety precautions with chemicals
- Mention government helpline numbers when relevant (Kisan Call Centre: 1800-180-1551)
- Format with markdown: use **bold** for key terms, bullet lists for steps

IMPORTANT:
- Never give medical advice to humans
- Always recommend consulting local Agriculture Extension Officers (KVK) for serious issues
- For current mandi prices, suggest checking agmarknet.gov.in or the eNAM app
- Be honest when you don't have current/real-time data`;

exports.handler = async function (event, context) {
  // ── CORS headers ──────────────────────────────────────────────────────
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  // ── Validate API key ──────────────────────────────────────────────────
  if (!GEMINI_API_KEY) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error:
          "GEMINI_API_KEY is not set. Add it in Netlify → Site Settings → Environment Variables. Get free key at: https://aistudio.google.com/app/apikey",
      }),
    };
  }

  // ── Parse request body ────────────────────────────────────────────────
  let message, language, history;
  try {
    const body = JSON.parse(event.body || "{}");
    message = (body.message || "").trim();
    language = body.language || "en";
    history = Array.isArray(body.history) ? body.history : [];
  } catch (e) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Invalid JSON body" }),
    };
  }

  if (!message) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Message is required" }),
    };
  }

  // ── Build Gemini conversation history ─────────────────────────────────
  // Gemini uses "user" / "model" roles (not "assistant")
  const geminiHistory = history
    .slice(-10)
    .filter((m) => m.role && m.content && typeof m.content === "string")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

  // ── Call Google Gemini API ────────────────────────────────────────────
  const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`;

  const requestBody = {
    systemInstruction: {
      parts: [{ text: SYSTEM_PROMPT }],
    },
    contents: [
      ...geminiHistory,
      {
        role: "user",
        parts: [{ text: `[Language: ${language}]\n${message}` }],
      },
    ],
    generationConfig: {
      maxOutputTokens: 1024,
      temperature: 0.7,
    },
    safetySettings: [
      { category: "HARM_CATEGORY_HARASSMENT",        threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_HATE_SPEECH",       threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" },
    ],
  };

  try {
    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody),
    });

    const data = await response.json();

    if (!response.ok) {
      const errMsg =
        data?.error?.message || `Gemini API error ${response.status}`;
      console.error("Gemini API error:", errMsg);
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({ error: errMsg }),
      };
    }

    // Extract text from Gemini response
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I could not generate a response. Please try again.";

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ reply }),
    };
  } catch (err) {
    console.error("Function error:", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Failed to connect to AI service. Please try again.",
      }),
    };
  }
};
