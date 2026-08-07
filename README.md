# 🛍️ Nexus AI Commerce

**Nexus AI Commerce** is a futuristic, next-generation e-commerce web application powered by **Google Gemini AI**. It reimagines online shopping by introducing interactive AI price negotiation, visual search, intelligent outfit recommendations, automated review analysis, dynamic price tracking, and a futuristic holographic AI assistant.

---

## ✨ Features

- 🤝 **Real-Time AI Price Negotiation**: Bargain dynamically with an AI agent to secure custom discounts based on cart volume and loyalty.
- 💬 **AI Customer Support & Shopping Assistant**: Context-aware assistant offering instant product recommendations and detailed specification breakdowns.
- 🖼️ **Multimodal Visual Search**: Upload product images to let Gemini analyze and match similar items from the catalog.
- 📊 **AI Product Review Summarizer**: Instant AI analysis of customer reviews, extracting key pros, cons, and sentiment scores.
- 👔 **Virtual Outfit & Style Assistant**: Curated fashion pairings and complete outfit recommendations tailored to user preferences.
- 📈 **Price History Tracker**: Interactive charts tracking historical prices to help users buy at the best time.
- 🤖 **Interactive AI Hologram UI**: Dynamic, futuristic interactive hologram interface for AI state visualization.
- 📦 **800+ Procedurally Cataloged Products**: Rich database across categories like Electronics, Fashion, Home, and more.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components & Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Motion / Framer Motion](https://motion.dev/)
- **Charts & Data Visualization**: [Recharts](https://recharts.org/)

### **Backend & AI**
- **Runtime & Server**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- **AI Integration**: [@google/genai SDK](https://www.npmjs.com/package/@google/genai) (Google Gemini API)
- **Dev Execution**: [TSX](https://github.com/privatenumber/tsx) & [esbuild](https://esbuild.github.io/)

---

## 🚀 Getting Started

### **Prerequisites**
- **Node.js** (v18 or higher recommended)
- **npm** (included with Node.js)
- A **Google Gemini API Key** (get one at [Google AI Studio](https://aistudio.google.com/))

---

### **Installation & Setup**

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/nexus-ai-commerce.git
   cd nexus-ai-commerce
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000`.

---

## 📜 Project Structure

```text
├── data/                  # Procedural product dataset (800+ items)
├── src/
│   ├── components/        # React components (AI Chat, Negotiation, Visual Search, etc.)
│   ├── App.jsx            # Main React layout and state orchestration
│   ├── main.jsx           # React app entry point
│   └── index.css          # Tailwind CSS styles and theme setup
├── server.js              # Express server + Gemini AI API integrations
├── .env.example           # Example environment configuration
├── package.json           # Project metadata and dependencies
└── vite.config.js         # Vite bundling configuration
```

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
