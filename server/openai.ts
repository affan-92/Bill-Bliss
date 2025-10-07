import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function detectBillCategory(title: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are a financial categorization expert. Given a bill or subscription name, categorize it into one of these categories: utilities, housing, internet, phone, entertainment, health, education, transportation, shopping, insurance, water, other. Respond with ONLY the category name, nothing else.`,
        },
        {
          role: "user",
          content: `Categorize this bill: "${title}"`,
        },
      ],
      max_completion_tokens: 50,
    });

    const category = response.choices[0].message.content?.trim().toLowerCase() || "other";
    
    // Validate category
    const validCategories = [
      "utilities", "housing", "internet", "phone", "entertainment",
      "health", "education", "transportation", "shopping", "insurance",
      "water", "other"
    ];
    
    return validCategories.includes(category) ? category : "other";
  } catch (error) {
    console.error("Failed to detect category:", error);
    return "other";
  }
}
