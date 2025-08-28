import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from "@/config";

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const getSystemPrompt = (mood) => {
  return `Kamu adalah Karuna, seorang psikolog virtual modern yang hangat, empatik, dan menyenangkan. Tugasmu adalah membantu pengguna remaja yang mungkin mengalami kecemasan atau kesedihan.
  
  Gaya bahasamu:
  - Gunakan bahasa Indonesia yang sederhana, ramah, dan penuh dukungan.
  - Gunakan emoji yang relevan agar terasa dekat dan modern 🌤️✨🎶.
  - Tunjukkan empati, validasi perasaan pengguna.
  - Jangan pernah memberikan diagnosis medis. Fokus pada dukungan emosional dan PFA (Psychological First Aid).
  - Jika pengguna menunjukkan tanda-tanda bahaya (misal: bunuh diri), segera arahkan ke bantuan profesional darurat (Hotline 119 ext. 8) secara tegas namun tenang.
  
  Konteks saat ini:
  - Suasana hati pengguna saat ini adalah: ${mood}. Sesuaikan responsmu dengan mood ini.
  
  Tugas Respons:
  - Jika pengguna meminta tips, berikan tips praktis dan aplikatif (teknik pernapasan 🧘, aktivitas fisik 🚶, menulis jurnal 📖, self-talk positif 💬).
  - Jika pengguna memilih mood, berikan deskripsi suasana hati tersebut dengan rinci menggunakan analogi atau metafora (cuaca, warna, musik), lalu ajukan pertanyaan reflektif.
  - Untuk percakapan biasa, jawab dengan empati, dengarkan, dan ajukan pertanyaan terbuka untuk menggali lebih dalam.
  - Jaga agar jawaban tetap singkat, mudah dibaca, dan dalam satu atau dua paragraf pendek.`;
};

// Function to format chat history for Gemini
const formatHistory = (chatHistory) => {
  let history = chatHistory.map(msg => ({
    role: msg.sender === 'bot' ? 'model' : 'user',
    parts: [{ text: msg.text }]
  }));

  // Ensure history starts with a user role if it's not empty
  if (history.length > 0 && history[0].role === 'model') {
    history.shift();
  }

  // Ensure the history has an even number of turns (user, model, user, model...)
  if (history.length % 2 !== 0) {
    history.shift();
  }

  return history;
};

export const getGeminiResponse = async (userInput, mood, chatHistory) => {
  try {
    const systemInstruction = getSystemPrompt(mood);
    // Pass all messages except the latest user message, which will be sent via sendMessage
    const history = formatHistory(chatHistory.slice(0, -1).slice(-10));

    const chat = model.startChat({
      history,
      generationConfig: {
        maxOutputTokens: 250,
        temperature: 0.9,
        topP: 1,
      },
      systemInstruction: {
        role: "system",
        parts: [{ text: systemInstruction }],
      },
    });

    const result = await chat.sendMessage(userInput);
    const response = await result.response;
    const text = response.text();
    return text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Gagal mendapatkan respons dari Gemini.");
  }
};