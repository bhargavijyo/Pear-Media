# Quick Start Guide - Pear Media AI

Run Pear Media AI locally in 5 minutes!

## ⚡ Prerequisites
- Node.js v18+ installed
- API keys from OpenAI and/or Gemini (get from [API_SETUP.md](./API_SETUP.md))
- Text editor (VS Code recommended)

## 🚀 5-Minute Setup

### 1️⃣ Clone Repository (1 min)
```bash
git clone https://github.com/your-username/pearmedia-ai-prototype.git
cd pearmedia-ai-prototype
```

### 2️⃣ Install Dependencies (2 min)
```bash
npm install
```

### 3️⃣ Setup Environment Variables (1 min)
```bash
# Copy template
cp .env.example .env

# Edit .env and add your API keys
# REACT_APP_OPENAI_KEY=sk_...
# REACT_APP_GEMINI_KEY=AIza_...
```

### 4️⃣ Start Development Server (1 min)
```bash
npm start
```

Your app will open at `http://localhost:3000` 🎉

## 📖 Using the Application

### Text-to-Image Workflow
1. Click **"Text Workflow"** tab
2. Type a prompt: e.g., "A sunset over mountains"
3. Click **"Enhance Prompt"**
4. Review AI enhancement
5. Click **"Generate Image"**
6. Wait for image to generate ✨

### Image-to-Variations Workflow
1. Click **"Image Workflow"** tab
2. Drag-and-drop or click to upload an image
3. View AI analysis (objects, colors, style, mood)
4. Click **"Generate Variations"**
5. View 3 new variations of your image 🎨

## 🛠️ Common Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Check code quality (if configured)
npm run lint
```

## 🔍 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation
│   ├── WorkflowText.tsx    # Text enhancement
│   └── WorkflowImage.tsx   # Image analysis
├── utils/
│   ├── apiHelpers.ts       # API integration
│   └── constants.ts        # Configuration
└── App.tsx                 # Main component
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions

## 🐛 Troubleshooting

### "API key not working"
- [ ] Check key is in `.env` (not `.env.example`)
- [ ] Verify key format (sk_ for OpenAI, AIza_ for Gemini)
- [ ] Check API platform dashboard

### "Port 3000 already in use"
```bash
npm start -- --port 3001
```

### "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Build fails"
```bash
npm run build  # Test build locally
# Check browser console for errors
```

## 📚 Documentation

- [Full README](./README.md) - Complete documentation
- [API Setup](./API_SETUP.md) - Get API keys
- [Deployment](./DEPLOYMENT.md) - Deploy to production

## 💡 Pro Tips

1. **Demo Prompts**: Click demo prompts to try without typing
2. **Upload Images**: Drag-and-drop for faster uploads
3. **Edit Enhancements**: Modify AI prompts before generating
4. **Rate Limiting**: Respect API limits when testing

## 🆘 Need Help?

- Check [API_SETUP.md](./API_SETUP.md) for API issues
- Read [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
- Review [README.md](./README.md) for full documentation
- Check browser console for error messages

## 🎉 Next Steps

✅ Run locally  
✅ Test both workflows  
✅ Get API keys  
✅ Deploy to Vercel  
✅ Share with friends  
✅ Make improvements  

---

**Ready to deploy?** → See [DEPLOYMENT.md](./DEPLOYMENT.md)  
**Need API keys?** → See [API_SETUP.md](./API_SETUP.md)  
**Want full docs?** → See [README.md](./README.md)
