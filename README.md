# Pear Media AI - Image and Text Generation Platform

A modern, responsive web application that integrates multiple AI APIs to perform advanced text enhancement and image generation workflows.

![Pear Media AI](https://img.shields.io/badge/Status-Active-green)
![License](https://img.shields.io/badge/License-MIT-blue)
![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue)

## 🎯 Features

### Text Workflow
- **Text Prompt Enhancement**: Transform simple user prompts into detailed, descriptive image-generation prompts using NLP
- **Interactive Approval**: Review and edit the enhanced prompt before image generation
- **Image Generation**: Automatically generate high-quality images using DALL-E or Stability AI

### Image Workflow
- **Image Upload**: Drag-and-drop or click-to-upload image interface
- **Visual Analysis**: AI-powered analysis of uploaded images including:
  - Main objects and subjects
  - Color palette detection
  - Artistic style identification
  - Mood and atmosphere recognition
  - Theme classification
- **Image Variations**: Generate stylistic variations and similar images based on analysis

## 🛠 Tech Stack

### Frontend
- **React 18.2** - UI framework
- **TypeScript** - Type safety
- **CSS3** - Responsive styling with gradients and animations

### APIs Integrated
1. **OpenAI API** (GPT-4o-mini + DALL-E 3)
   - Text enhancement
   - Image generation

2. **Google Gemini API** (1.5 Flash)
   - Text enhancement (fallback)
   - Image analysis and vision tasks

3. **Stability AI** (SDXL) - Alternative image generation

4. **Hugging Face** (Optional)
   - Additional vision and generation models

## 📋 Prerequisites

- Node.js v18 or higher
- npm or yarn package manager
- API keys from:
  - OpenAI (https://platform.openai.com)
  - Google Gemini (https://aistudio.google.com)
  - Stability AI (https://platform.stability.ai)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/pearmedia-ai-prototype.git
cd pearmedia-ai-prototype
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
```
REACT_APP_OPENAI_KEY=your_openai_key_here
REACT_APP_GEMINI_KEY=your_gemini_key_here
REACT_APP_STABILITY_KEY=your_stability_ai_key_here
```

**⚠️ Important Security Notes:**
- Never commit `.env` to version control (it's in `.gitignore`)
- Always use environment variables for sensitive data
- Regenerate API keys if accidentally exposed

### 4. Run Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

### 5. Build for Production
```bash
npm build
```

## 📁 Project Structure

```
pearmedia-ai-prototype/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── Navbar.css
│   │   ├── WorkflowText.tsx    # Text enhancement workflow
│   │   ├── WorkflowText.css
│   │   ├── WorkflowImage.tsx   # Image analysis workflow
│   │   └── WorkflowImage.css
│   ├── utils/
│   │   ├── apiHelpers.ts       # API integration functions
│   │   └── constants.ts        # Configuration and prompts
│   ├── App.tsx                 # Main application component
│   ├── App.css
│   ├── index.tsx               # React entry point
│   └── index.css
├── .env                        # Environment variables (not in Git)
├── .env.example                # Template for environment variables
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md                   # This file
```

## 🔌 API Integration Details

### Text Enhancement API
**Endpoint:** OpenAI Chat Completions or Gemini API
**System Prompt:** "You are an expert prompt engineer..."
**Task:** Transform user input into detailed image generation prompts

**Sample Request:**
```javascript
{
  "model": "gpt-4o-mini",
  "messages": [
    {
      "role": "system",
      "content": "You are an expert prompt engineer..."
    },
    {
      "role": "user",
      "content": "A cat in space"
    }
  ]
}
```

### Image Generation API
**Endpoint:** DALL-E 3 or Stability AI
**Task:** Generate high-quality images from enhanced prompts
**Features:** Quality control, size selection, variety

### Image Analysis API
**Endpoint:** Gemini 1.5 Flash (Multimodal)
**Task:** Analyze uploaded images and extract metadata
**Output:** JSON with objects, colors, style, mood, theme

## 🎨 Workflow Examples

### Text-to-Image Workflow
1. User enters: "A cozy coffee shop"
2. System enhances to: "A warmly-lit, nostalgic coffee shop interior with vintage wooden furniture, soft golden hour sunlight streaming through large windows, aromatic coffee cups with latte art, indie music posters on exposed brick walls, moody color grading with deep browns and warm amber tones, 50mm photography style..."
3. User reviews and approves
4. AI generates high-quality image

### Image-to-Variation Workflow
1. User uploads coffee shop image
2. System analyzes: objects (cups, furniture), colors (brown, cream, gold), style (vintage aesthetic), mood (cozy), theme (cafe)
3. System generates 3 variations in different styles
4. User can download or regenerate

## 🎯 Usage Guide

### For Text Workflow
1. Click **"Text Workflow"** tab
2. Enter or select a demo prompt
3. Click **"Enhance Prompt"**
4. Review AI enhancement
5. Edit if needed
6. Click **"Generate Image"**
7. Wait for generation and view result

### For Image Workflow
1. Click **"Image Workflow"** tab
2. Drag-and-drop or click to upload image
3. System analyzes automatically
4. Review analysis results
5. Click **"Generate Variations"**
6. View 3 AI-generated variations

## ⚙️ Configuration

### Adjusting API Parameters
Edit `src/utils/constants.ts`:
```typescript
export const API_CONFIG = {
  OPENAI_MODEL: "gpt-4o-mini",      // Model selection
  GEMINI_MODEL: "gemini-1.5-flash",
  TIMEOUT: 30000,                    // Request timeout in ms
};

export const UI_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024,  // 10MB
  ALLOWED_IMAGE_TYPES: [...],        // Supported formats
};
```

### Customizing Prompts
Edit system prompts in `src/utils/constants.ts`:
```typescript
export const PROMPTS = {
  ENHANCE_PROMPT: "Your custom enhancement prompt...",
  ANALYZE_IMAGE: "Your custom analysis prompt...",
  // ...
};
```

## 🚨 Error Handling

The application includes comprehensive error handling:
- API timeout protection (30 seconds)
- File size validation (max 10MB)
- Graceful fallbacks between APIs
- User-friendly error messages
- Loading states and spinners

## 📦 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Login and deploy
vercel login
vercel
```

### Environment Variables on Vercel
1. Go to Project Settings → Environment Variables
2. Add your API keys:
   - `REACT_APP_OPENAI_KEY`
   - `REACT_APP_GEMINI_KEY`
   - `REACT_APP_STABILITY_KEY`

### Deploy to Netlify
```bash
npm run build
# Drag and drop 'build' folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm run build
# Push to gh-pages branch
```

## 📊 Performance Optimization

- Image lazy loading
- CSS-in-JS optimization
- Async API calls
- Error boundary implementation
- Production build optimization

## 🧪 Testing

```bash
npm test
```

Includes tests for:
- API helper functions
- Component rendering
- Error handling
- User interactions

## 🔐 Security Best Practices

- ✅ API keys stored in environment variables
- ✅ HTTPS-only communication
- ✅ CORS configuration
- ✅ Input validation
- ✅ XSS protection
- ✅ Rate limiting on API calls

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📱 Responsive Design

- Mobile-first approach
- Tablet optimization
- Desktop full experience
- Touch-friendly interface

## 🐛 Known Issues & Limitations

1. **API Rate Limits**: Each API has usage limits; respect tiers
2. **Image Generation Time**: DALL-E 3 can take 30-60 seconds
3. **File Sizes**: Recommended max 10MB for uploads
4. **Timeout**: 30-second timeout on all requests

## 🚀 Future Enhancements

- [ ] Batch processing for multiple images
- [ ] Image upscaling and enhancement
- [ ] Background removal
- [ ] Style transfer
- [ ] Video generation support
- [ ] Multi-language support
- [ ] User authentication
- [ ] History/favorites
- [ ] API usage analytics

## 📄 License

MIT License - feel free to use for personal or commercial projects

## 👥 Contributors

- Author: Your Name
- Contributors: Community

## 📧 Support

For issues, questions, or feature requests:
- Open an issue on GitHub
- Email: support@pearmedia.ai
- Twitter: @pearmediaai

## 🎓 Learning Resources

- [OpenAI API Docs](https://platform.openai.com/docs)
- [Google Gemini Docs](https://ai.google.dev)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 🙏 Acknowledgments

- OpenAI for GPT and DALL-E
- Google for Gemini API
- Stability AI for image generation
- React community for excellent tools

---

**Made with ❤️ by Pear Media Team**

**Last Updated:** March 28, 2024
**Version:** 1.0.0
