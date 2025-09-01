// services/recommender.ts
import { GoogleGenerativeAI } from "@google/generative-ai";
import { PRODUCT_CATALOG } from "./product_Catalog";

// Gemini API Key (keep this secret, add in .env in real projects)
const genAI = new GoogleGenerativeAI("YOUR_GEMINI_API_KEY");

export interface Recommendation {
  product_name: string;
  brand: string;
  price: number;
  category: string;
  description: string;
  reason: string;
}

export async function recommend(query: string): Promise<Recommendation[]> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Build a prompt with the catalog + user query
    const prompt = `
      You are an AI Product Advisor. A user described their needs:
      "${query}"

      Compare their request with the following product catalog:

      ${JSON.stringify(PRODUCT_CATALOG, null, 2)}

      Return the top 3 most relevant products in JSON format like this:
      [
        {
          "product_name": "...",
          "brand": "...",
          "price": ...,
          "category": "...",
          "description": "...",
          "reason": "Explain why this product matches"
        }
      ]
    `;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    // Parse the JSON response from Gemini
    const parsed = JSON.parse(response);
    return parsed;
  } catch (error) {
    console.error("Error in recommend:", error);
    return [];
  }
}
