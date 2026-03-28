# API Setup Guide - Pear Media AI

This guide helps you obtain free/trial API keys for all services used by Pear Media AI.

## 📋 Overview

| API | Purpose | Free Tier | Setup Time |
|-----|---------|-----------|-----------|
| OpenAI | Text enhancement + Image generation (DALL-E 3) | $5 credits | 5 min |
| Google Gemini | Text enhancement + Image analysis | Unlimited | 5 min |
| Stability AI | Alternative image generation | Free tier | 5 min |

## 🎯 APIs (By Priority)

### Priority 1: OpenAI (Recommended)
**Use for:** Text enhancement + DALL-E 3 image generation

#### Setup Steps:
1. Go to https://platform.openai.com/account/api-keys
2. Sign up with email or Google
3. Create new API key
4. Copy key to `.env`:
   ```
   REACT_APP_OPENAI_KEY=sk_test_your_key_here
   ```

#### Features:
- GPT-4o-mini: Fast text enhancement
- DALL-E 3: High-quality image generation
- 5-month trial credits worth $5

#### Pricing:
- GPT-4o-mini: ~$0.15 per 1M input tokens
- DALL-E 3: $0.04 per 1024x1024 image

#### Rate Limiting:
- Free: 3 requests/minute
- Paid: 500 requests/minute

---

### Priority 2: Google Gemini (Free Alternative)
**Use for:** Text enhancement + Image analysis

#### Setup Steps:
1. Go to https://aistudio.google.com/app/apikey
2. Click **"Get API Key"** → **"Create API key in new project"**
3. Copy key
4. Add to `.env`:
   ```
   REACT_APP_GEMINI_KEY=AIza_your_key_here
   ```

#### Features:
- Gemini 1.5 Flash: Fast text and vision AI
- Unlimited free tier (with fair usage)
- Multimodal: Can process text and images

#### Pricing:
- Free tier: 60 requests per minute
- No credit card required!

#### Rate Limiting:
- Free: 60 requests/minute
- Paid: 1,000+ requests/minute

---

### Priority 3: Stability AI (Optional)
**Use for:** Alternative image generation

#### Setup Steps:
1. Go to https://platform.stability.ai/account/keys
2. Sign up with email
3. Create API key
4. Add to `.env`:
   ```
   REACT_APP_STABILITY_KEY=sk_your_key_here
   ```

#### Features:
- SDXL: High-quality image generation
- Free credits: $10/month
- Multiple image sizes and options

#### Pricing:
- $0.018 per image (v2 Ultra/HD)
- Free credits: $10/month for free users

#### Rate Limiting:
- Free: 15 images/day
- Paid: 100+ images/minute

---

## 🔑 Quick Setup Checklist

### Step 1: OpenAI
- [ ] Create account at openai.com
- [ ] Go to API keys page
- [ ] Create new secret key
- [ ] Add to `.env` as `REACT_APP_OPENAI_KEY`
- [ ] Test API key

### Step 2: Google Gemini
- [ ] Go to aistudio.google.com
- [ ] Click "Get API Key"
- [ ] Create in new/existing project
- [ ] Copy API key
- [ ] Add to `.env` as `REACT_APP_GEMINI_KEY`

### Step 3: Stability AI (Optional)
- [ ] Sign up at stability.ai
- [ ] Go to account → API keys
- [ ] Create new key
- [ ] Add to `.env` as `REACT_APP_STABILITY_KEY`

## ⚙️ API Configuration Examples

### Using OpenAI Only (Recommended for Beginners)
```env
REACT_APP_OPENAI_KEY=sk_test_xxxxxxxxxxxx
REACT_APP_GEMINI_KEY=
REACT_APP_STABILITY_KEY=
```

### Using Gemini Only (Free Unlimited Tier)
```env
REACT_APP_OPENAI_KEY=
REACT_APP_GEMINI_KEY=AIza_xxxxxxxxxxxx
REACT_APP_STABILITY_KEY=
```

### Using Multiple APIs (Recommended for Redundancy)
```env
REACT_APP_OPENAI_KEY=sk_test_xxxxxxxxxxxx
REACT_APP_GEMINI_KEY=AIza_xxxxxxxxxxxx
REACT_APP_STABILITY_KEY=sk_xxxxxxxxxxxx
```

## 🧪 Testing Your API Keys

### Test OpenAI Key
```javascript
// In browser console
fetch('https://api.openai.com/v1/models', {
  headers: { 'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_KEY}` }
})
.then(r => r.json())
.then(console.log)
```

### Test Gemini Key
```javascript
fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.REACT_APP_GEMINI_KEY}`)
.then(r => r.json())
.then(console.log)
```

## 💰 Cost Estimation

### Small Usage (100 images/month)
- OpenAI: ~$3-5/month
- Gemini: FREE
- Total: ~$3-5/month

### Medium Usage (500 images/month)
- OpenAI: ~$15-20/month
- Gemini: FREE
- Total: ~$15-20/month

### High Usage (1000+ images/month)
- OpenAI: $30-50+/month
- Gemini: FREE
- Total: $30-50+/month

**Tip:** Use Gemini for free tier to save costs!

## 🛡️ API Key Security

### DO's ✅
- Use environment variables
- Rotate keys regularly
- Use different keys per environment
- Monitor usage for anomalies
- Set spending limits

### DON'Ts ❌
- Don't hardcode keys in source code
- Don't commit .env to Git
- Don't share keys publicly
- Don't use production keys locally
- Don't commit package-lock.json with exposed keys

### If Key is Compromised
1. **Immediately** revoke the key on the API platform
2. Generate a new key
3. Update all deployments
4. Check billing for unauthorized usage
5. Reach out to support if needed

## 📞 Common Issues & Solutions

### "Invalid API Key"
- [ ] Copy key exactly (no spaces)
- [ ] Verify key hasn't expired
- [ ] Check correct prefix (sk_ for OpenAI, AIza_ for Gemini)
- [ ] Regenerate key if unsure

### "Rate Limit Exceeded"
- [ ] Wait before making new requests
- [ ] Implement exponential backoff
- [ ] Upgrade to paid tier
- [ ] Use multiple API keys

### "No credits available"
- [ ] Check billing settings
- [ ] Add payment method
- [ ] Create new project with fresh free tier
- [ ] Request additional free credits

### "Model not available"
- [ ] Verify correct model name
- [ ] Check if model is available in your region
- [ ] Try alternative model
- [ ] Check API documentation

## 📚 API Documentation Links

- [OpenAI Documentation](https://platform.openai.com/docs)
  - [Chat Completions](https://platform.openai.com/docs/api-reference/chat/create)
  - [Images](https://platform.openai.com/docs/api-reference/images/create)

- [Google Gemini Documentation](https://ai.google.dev/docs)
  - [Models Reference](https://ai.google.dev/models)
  - [Python SDK](https://ai.google.dev/tutorials/python_quickstart)

- [Stability AI Documentation](https://platform.stability.ai/docs)
  - [Text-to-Image](https://platform.stability.ai/docs/api-reference#tag/v1generation)

## 🚀 Next Steps

1. ✅ Obtain API keys above
2. ✅ Create `.env` file with keys
3. ✅ Run `npm start` locally
4. ✅ Test both workflows
5. ✅ Deploy to production

---

**Need Help?**
- Check platform-specific FAQs
- Read API documentation
- Join community forums
- Contact support

**Last Updated:** March 28, 2024
