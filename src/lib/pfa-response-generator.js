import { getGeminiResponse } from '@/lib/gemini';
import { moods } from '@/data/moods';
import { tipsResponses } from '@/data/tips';

export const PFA = {
  LOOK: 'Look',
  LISTEN: 'Listen',
  LINK: 'Link',
};

// This function will now be the main entry point.
// It decides whether to use a canned response or call the Gemini API.
export const generateBotResponse = async (userInput, mood, chatHistory) => {
    const input = userInput;

    // Handle special internal commands with local logic first
    if (input.startsWith('[PILIH_MOOD:')) {
        const moodId = input.substring(12, input.length - 1);
        const moodData = moods.find(m => m.id === moodId);
        if (moodData && moodData.responses) {
            const response = moodData.responses[Math.floor(Math.random() * moodData.responses.length)];
            return { text: response, pfaCategory: PFA.LISTEN };
        }
    }

    if (input === '[MINTA_TIPS]') {
        const allTips = Object.values(tipsResponses).flat();
        const specificTips = allTips.filter(tip => !tipsResponses.default.includes(tip));
        let selectedTips = [];
        while(selectedTips.length < 2 && specificTips.length > 0) {
            const randomIndex = Math.floor(Math.random() * specificTips.length);
            selectedTips.push(specificTips.splice(randomIndex, 1)[0]);
        }
        
        const responseText = "Tentu, ini dia beberapa tips praktis yang bisa kamu coba untuk merasa lebih baik! 🌱\n\n" + selectedTips.join("\n\n");
        return { text: responseText, pfaCategory: PFA.LINK };
    }
    
    // For all other inputs, call the Gemini API
    try {
        const geminiText = await getGeminiResponse(input, mood, chatHistory);
        // We can try to categorize the response from Gemini, but for now let's default to LISTEN
        return { text: geminiText, pfaCategory: PFA.LISTEN };
    } catch (error) {
        console.error("Error fetching from Gemini API:", error);
        // Fallback response if API fails
        return { 
            text: "Maaf, sepertinya saya sedang kesulitan terhubung. Bisakah kamu ulangi lagi?", 
            pfaCategory: PFA.LINK 
        };
    }
};