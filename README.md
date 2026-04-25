# 🌾 AgriBot AI — Smart Farming Assistant

> An intelligent agriculture chatbot for Indian farmers — answers questions about crops, soil, fertilizers, diseases, weather, government schemes, and more. Supports **English, Hindi & Punjabi**.

![AgriBot Banner](https://img.shields.io/badge/AgriBot-AI%20Powered-brightgreen?style=for-the-badge&logo=leaf)
![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=for-the-badge&logo=netlify)
![Claude AI](https://img.shields.io/badge/AI-Claude%20by%20Anthropic-orange?style=for-the-badge)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌱 Agriculture Expert | Answers all farming questions with expert knowledge |
| 🗣️ Multi-language | English, Hindi (हिंदी), Punjabi (ਪੰਜਾਬੀ) |
| 🔄 Conversation Memory | Remembers context across the conversation |
| 📱 Mobile Friendly | Fully responsive design |
| ⚡ Fast Responses | Powered by Claude Haiku (fastest Claude model) |
| 🎯 Topic Chips | Quick-start buttons for common farming questions |
| 🏛️ Govt Schemes | PM-Kisan, PMFBY, Kisan Credit Card info |

---

## 📂 Project Structure

```
agri-chatbot/
├── package.json              ← React app config & dependencies
├── netlify.toml              ← Netlify build & deployment config
├── .env.example              ← Template for environment variables
├── .gitignore                ← Files to exclude from Git
│
├── public/
│   └── index.html            ← HTML template with fonts & meta tags
│
├── src/
│   ├── index.js              ← React entry point
│   ├── App.js                ← Main chatbot UI component
│   └── App.css               ← Earthy organic theme styles
│
├── netlify/
│   └── functions/
│       └── chat.js           ← Serverless AI function (Anthropic API)
│
└── README.md                 ← This file
```

---

## 🚀 Deploy to Netlify (Step-by-Step)

### Step 1 — Get Your Free API Key

1. Go to **[aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)**
2. Sign up for a free account
3. Click **API Keys** → **Create Key**
4. Copy the key (starts with `sk-ant-...`)

---

### Step 2 — Upload to GitHub

```bash
# 1. Initialize Git in your project folder
git init
git add .
git commit -m "Initial AgriBot commit"

# 2. Create a new repo on github.com
# 3. Push your code
git remote add origin https://github.com/YOUR_USERNAME/agri-chatbot.git
git branch -M main
git push -u origin main
```

---

### Step 3 — Deploy on Netlify

1. Go to **[netlify.com](https://netlify.com)** and log in
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your **GitHub** account
4. Select the **agri-chatbot** repository
5. Netlify will auto-detect these settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
6. Click **"Deploy site"**

---

### Step 4 — Add Your API Key (IMPORTANT!)

1. In Netlify, go to **Site Settings** → **Environment Variables**
2. Click **"Add variable"**
3. Add:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** `AIza-your-gemini-key-here`
4. Click **Save**
5. Go to **Deploys** → **Trigger deploy** → **Deploy site**

✅ **Your chatbot is now live!**

---

## 💻 Run Locally (Development)

```bash
# 1. Install dependencies
npm install

# 2. Install Netlify CLI globally
npm install -g netlify-cli

# 3. Create your .env file
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY

# 4. Start local development (includes Netlify functions)
netlify dev
```

Open [http://localhost:8888](http://localhost:8888) in your browser.

---

## 🌿 What AgriBot Can Answer

- **Crops:** wheat, paddy/rice, cotton, sugarcane, maize, vegetables, fruits
- **Diseases & Pests:** Yellow rust, blast, aphids, whitefly, boll weevil + treatments
- **Fertilizers:** NPK dosage, DAP, urea, micronutrients, biofertilizers, organic manure
- **Soil:** Testing methods, pH correction, soil health card, drainage
- **Irrigation:** Drip, sprinkler, flood — setup, timing, water conservation
- **Weather:** Best sowing times, climate risks, season planning
- **Government Schemes:** PM-Kisan, PMFBY, KCC, MSP, eNAM, soil health scheme
- **Market/Mandi:** Price guidance, storage tips, post-harvest handling
- **Organic Farming:** Natural farming, zero budget, vermicompost, biocontrol
- **Livestock:** Dairy, poultry, goat farming basics

---

## 🔧 Customization

### Change AI Model (in `netlify/functions/chat.js`)
```javascript
// Fast & cheap (recommended for chatbot)
model: "gemini-1.5-flash-4-5-20251001"

// More powerful responses
model: "claude-sonnet-4-6"
```

### Add More Languages
In `src/App.js`, add to `LANGUAGES` array:
```javascript
{ code: "mr", label: "MR 🌾" }, // Marathi
{ code: "gu", label: "GU 🌿" }, // Gujarati
```

### Change Colors (in `src/App.css`)
Edit the CSS variables in `:root { }` at the top of `App.css`.

---

## 📞 Useful Agriculture Resources

- **Kisan Call Centre:** 1800-180-1551 (Free, 7am-10pm)
- **eNAM App:** Online mandi prices — [enam.gov.in](https://enam.gov.in)
- **Agmarknet:** Mandi prices — [agmarknet.gov.in](https://agmarknet.gov.in)
- **PM-Kisan:** [pmkisan.gov.in](https://pmkisan.gov.in)
- **Soil Health Card:** [soilhealth.dac.gov.in](https://soilhealth.dac.gov.in)
- **IMD Weather:** [mausam.imd.gov.in](https://mausam.imd.gov.in)

---

## 🛡️ Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | ✅ Yes | Your Claude AI API key from aistudio.google.com/app/apikey |

---

## 📄 License

MIT License — Free to use and modify for farmers and agricultural organizations.

---

<div align="center">
  Made with ❤️ for Indian Farmers 🌾
  <br>
  <strong>Jai Jawan, Jai Kisan! 🙏</strong>
</div>
