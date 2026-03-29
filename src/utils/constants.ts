// Default system prompts for API calls
export const PROMPTS = {
  ENHANCE_PROMPT: `You are an expert prompt engineer. Transform the following simple request into a 50-75 word descriptive masterpiece for an AI image generator. Include specific details about lighting, camera angle, artistic style, mood, and composition. Return ONLY the enhanced prompt, nothing else.`,
  
  ANALYZE_IMAGE: `Analyze this image and provide a JSON response with these fields: 
    - main_objects: array of main objects/subjects
    - colors: array of dominant colors
    - style: artistic style (e.g., oil painting, cyberpunk, photorealistic)
    - mood: overall mood or atmosphere
    - theme: general theme or category
    Return ONLY valid JSON, no markdown or extra text.`,
  
  GENERATE_VARIATIONS: `Create 3 different creative prompts for image generation based on this analysis. Make each one unique in style or perspective:`,
};

// API Configuration
export const API_CONFIG = {
  OPENAI_MODEL: "gpt-4o-mini",
  GEMINI_MODEL: "gemini-2.0-flash",
  TIMEOUT: 30000, // 30 seconds
};

// UI Configuration
export const UI_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp", "image/gif"],
};

export const DEMO_PROMPTS = [
  "A futuristic city at sunset",
  "A cozy coffee shop interior",
  "An underwater coral reef",
  "A magical forest with bioluminescent plants",
  "A minimalist geometric landscape",
];
