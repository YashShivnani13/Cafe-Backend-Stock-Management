import { GoogleGenAI, Modality } from "@google/genai";
import fs from 'fs';
import path from 'path';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const script = `Welcome to BrewMaster Cafe OS, the comprehensive management system designed to streamline your cafe's operations.
At the top level, our Super Admin view gives you a global command center. Manage multiple outlets, track aggregated revenue, and oversee your entire business empire from a single screen.
Dive into the Dashboard for real-time insights. Monitor live sales, active orders, and catch low stock alerts instantly. Toggle between live data and historical reports to make data-driven decisions.
Our Point of Sale system is built for speed. Staff can browse the visual menu, customize orders with kitchen notes, apply discounts, and process payments via Cash, Card, or UPI in seconds.
Inventory management is no longer a headache. Ingredients are automatically deducted with every order. Track stock levels in real-time, manage suppliers, and receive bulk stock with just a few clicks.
With robust Team Management, you can assign specific roles like Admin or Staff, ensuring secure and appropriate access for every employee.
BrewMaster Cafe OS: Efficiency, Control, and Growth, all in one place.`;

async function generateAudio() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: script }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const buffer = Buffer.from(base64Audio, 'base64');
      const publicDir = path.join(process.cwd(), 'public');
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir);
      }
      fs.writeFileSync(path.join(publicDir, 'explainer.mp3'), buffer);
      console.log('Audio generated successfully at public/explainer.mp3');
    } else {
      console.error('No audio data received');
    }
  } catch (error) {
    console.error('Error generating audio:', error);
  }
}

generateAudio();
