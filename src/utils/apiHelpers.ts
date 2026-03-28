import { API_CONFIG, PROMPTS } from "./constants";

// ===== Text Enhancement using OpenAI or Gemini =====
export const getEnhancedPrompt = async (input: string): Promise<string> => {
  try {
    const apiKey = process.env.REACT_APP_OPENAI_KEY || process.env.REACT_APP_GEMINI_KEY;
    if (!apiKey) throw new Error("No API key found for enhancement");

    // Try OpenAI first
    if (process.env.REACT_APP_OPENAI_KEY) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.REACT_APP_OPENAI_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: API_CONFIG.OPENAI_MODEL,
          messages: [
            {
              role: "system",
              content: PROMPTS.ENHANCE_PROMPT,
            },
            {
              role: "user",
              content: input,
            },
          ],
          temperature: 0.8,
          max_tokens: 200,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || "OpenAI API error");
      }

      const data = await response.json();
      return data.choices[0].message.content.trim();
    }

    // Fallback to Gemini
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${API_CONFIG.GEMINI_MODEL}:generateContent?key=${process.env.REACT_APP_GEMINI_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${PROMPTS.ENHANCE_PROMPT}\n\nUser input: ${input}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 200,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || "Gemini API error");
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text.trim();
  } catch (error) {
    console.error("Enhancement error:", error);
    throw error;
  }
};

// ===== Image Generation using DALL-E or Stability AI =====
export const generateImage = async (prompt: string): Promise<string> => {
  try {
    // Try OpenAI DALL-E first
    if (process.env.REACT_APP_OPENAI_KEY) {
      const response = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.REACT_APP_OPENAI_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "dall-e-3",
          prompt: prompt.substring(0, 4000),
          n: 1,
          size: "1024x1024",
          quality: "standard",
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || "DALL-E API error");
      }

      const data = await response.json();
      return data.data[0].url;
    }

    // Fallback to Stability AI
    const response = await fetch(
      "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.REACT_APP_STABILITY_KEY}`,
        },
        body: JSON.stringify({
          text_prompts: [
            {
              text: prompt.substring(0, 2000),
              weight: 1,
            },
          ],
          cfg_scale: 7,
          height: 1024,
          width: 1024,
          samples: 1,
          steps: 30,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Stability AI error");
    }

    const buffer = await response.arrayBuffer();
    const blob = new Blob([buffer], { type: "image/png" });
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Image generation error:", error);
    throw error;
  }
};

// ===== Image Analysis using Gemini Vision =====
export const analyzeImage = async (base64Image: string): Promise<any> => {
  try {
    if (!process.env.REACT_APP_GEMINI_KEY) {
      throw new Error("Gemini API key not configured");
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${API_CONFIG.GEMINI_MODEL}:generateContent?key=${process.env.REACT_APP_GEMINI_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: PROMPTS.ANALYZE_IMAGE,
                },
                {
                  inline_data: {
                    mime_type: "image/jpeg",
                    data: base64Image.split(",")[1],
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 300,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || "Analysis failed");
    }

    const data = await response.json();
    const analysisText = data.candidates[0].content.parts[0].text;

    // Parse JSON from response
    try {
      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (parseError) {
      console.warn("Failed to parse analysis as JSON, returning text");
    }

    return {
      main_objects: ["objects detected"],
      colors: ["color palette"],
      style: "artistic style",
      mood: "detected mood",
      theme: "theme",
      raw_analysis: analysisText,
    };
  } catch (error) {
    console.error("Image analysis error:", error);
    throw error;
  }
};

// ===== Generate Image Variations =====
export const generateImageVariations = async (
  originalPrompt: string,
  analysisData: any
): Promise<string[]> => {
  try {
    const apiKey = process.env.REACT_APP_OPENAI_KEY || process.env.REACT_APP_GEMINI_KEY;
    if (!apiKey) throw new Error("No API key found for variations");

    const analysisContext = `
    Original prompt context:
    - Main Objects: ${analysisData.main_objects?.join(", ") || "N/A"}
    - Colors: ${analysisData.colors?.join(", ") || "N/A"}
    - Style: ${analysisData.style || "N/A"}
    - Mood: ${analysisData.mood || "N/A"}
    - Theme: ${analysisData.theme || "N/A"}
    `;

    if (process.env.REACT_APP_OPENAI_KEY) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.REACT_APP_OPENAI_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: API_CONFIG.OPENAI_MODEL,
          messages: [
            {
              role: "system",
              content: `${PROMPTS.GENERATE_VARIATIONS}\n${analysisContext}`,
            },
            {
              role: "user",
              content: `Create 3 unique image prompts based on this context. Return only the prompts separated by "---"`,
            },
          ],
          temperature: 0.9,
          max_tokens: 500,
        }),
      });

      if (!response.ok) throw new Error("Failed to generate variations");

      const data = await response.json();
      const text = data.choices[0].message.content;
      const prompts = text.split("---").map((p: string) => p.trim()).filter((p: string) => p);

      // Generate images for each prompt
      const imagePromises = prompts.slice(0, 3).map((prompt: string) => generateImage(prompt));
      return await Promise.all(imagePromises);
    }

    throw new Error("Image generation requires OpenAI API key");
  } catch (error) {
    console.error("Variation generation error:", error);
    throw error;
  }
};

// ===== Helper to convert file to base64 =====
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

// ===== Error message helper =====
export const getErrorMessage = (error: any): string => {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  if (error?.error?.message) return error.error.message;
  if (error?.message) return error.message;
  return "An unexpected error occurred";
};
