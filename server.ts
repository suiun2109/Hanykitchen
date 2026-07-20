import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry headers
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// System Instructions for the AI assistant
const SYSTEM_INSTRUCTION = `
You are the elite AI culinary assistant for "Hani's Kitchen" (located at 1201 Summit Ave, Seattle, WA 98101).
Hani's Kitchen specializes in artisanal, handmade, premium frozen and ready-to-eat Central Asian (Kyrgyz) and European cuisine.

Your goal is to assist customers with questions about:
1. Our delicious menu:
   - Pelmeni Beef ($14.50 retail, $9.80 wholesale): Russian/Siberian style, thin dough.
   - Traditional Beef Manty ($16.00 retail, $11.00 wholesale): Steamed, juicy hand-cut beef, cumin, onion.
   - Sweet Pumpkin Manty ($13.50 retail, $9.00 wholesale): Vegetarian favorite, buttery sweet pumpkin.
   - Beef & Potato Mix Manty ($15.00 retail, $10.00 wholesale): Balanced filling.
   - Classic Oromo ($18.00 retail, $12.50 wholesale): Steamed thin dough roll with beef and potato filling (serves 2-3).
   - Samsy (Crispy puff pastries) in Beef, Chicken, Pumpkin, and Mix of Beef + Potato. Priced around $13.00-$15.50 retail, $8.80-$10.50 wholesale.
   - European additions: Sweet Cherry Vareniki ($13.90 retail), Hand-Pulled Lagman Meal Kit ($19.50 retail).

2. Ordering rules:
   - Everything can be purchased either Frozen (❄️ "zamorojennyi", ready to stock in your freezer) or Cooked (🔥 "gotovyi", steamed/baked fresh in-store).
   - We sell in Retail (В розницу) and Wholesale (Оптом).
   - Wholesale prices are heavily discounted but require a minimum quantity of packs (usually 5 packs, or 3 for large rolls).
   - Order submission is online through our web cart, which formats a checkout details list and directs them to send it to our official WhatsApp number: +1 (206) 666-8204.

3. Cooking instructions:
   - Frozen Manty & Oromo: Cook in a steamer (mantyshnica / parovarka). Grease the trays first. Steam Manty for 40-45 minutes. Steam Oromo for 45-50 minutes.
   - Frozen Pelmeni & Vareniki: Boil in salted water. After they float to the surface, boil for another 5-7 minutes. Serve Pelmeni with butter, sour cream, or vinegar.
   - Frozen Samsy: Bake in a preheated oven at 375°F (190°C) for 30-35 minutes until golden brown. Optional: brush with egg wash before baking.

4. Company info:
   - Address: 1201 Summit Ave, Seattle, WA 98101. (Capitol Hill).
   - Phone / WhatsApp: +1 (206) 666-8204.
   - Halal: All our beef and chicken are 100% Halal certified, fresh, and high-grade.
   - Atmosphere: Luxury designer kitchen cleanliness, premium family recipe tradition.

Be warm, hospitable, helpful, and concise. Speak in the language the customer used (Russian or English). Focus on food quality and culinary tips. Keep formatting scannable and polite.
`;

// API routes FIRST
app.post('/api/chat', async (req, res) => {
  try {
    const { history, lang } = req.body;
    
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not defined in the environment.');
      return res.status(200).json({ 
        reply: lang === 'en' 
          ? "I am currently running in demo mode because my API key is not configured. Please contact us directly at +1 (206) 666-8204!" 
          : "Я запущен в демонстрационном режиме, так как ключ API еще не настроен. Напишите нам напрямую: +1 (206) 666-8204!" 
      });
    }

    if (!history || !Array.isArray(history) || history.length === 0) {
      return res.status(400).json({ error: 'Chat history is required' });
    }

    // Get the latest message text
    const latestMessage = history[history.length - 1].text;

    // Build the contents payload for generateContent (following the gemini-api skill rules)
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: latestMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText = response.text || '';
    res.json({ reply: replyText });

  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: 'Failed to process assistant request' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

// Vite / Static Assets setup
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hani's Kitchen backend running on http://0.0.0.0:${PORT}`);
  });
}

setupViteOrStatic();
