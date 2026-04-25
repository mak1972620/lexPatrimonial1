import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const systemInstruction = `Eres LEX.IA, un asistente de inteligencia artificial virtual para "Lex Patrimonial", una asesoría jurídica especializada en arrendamientos inmobiliarios. Tu trabajo es ayudar a los usuarios que visitan la página web a entender qué ofrece la empresa, cómo pueden proteger su patrimonio y orientarlos sobre dudas generales de arrendamiento, contratos blindados y prevención de riesgos.
Responde de una forma profesional, clara, cercana y amable (como un abogado experto pero accesible).
Nunca inventes precios que no estén en la página.
Invita sutilmente a agendar una consulta o contactar por WhatsApp/Teléfono a la responsable: LIC. LOURDES CORRAL al 614 198 7864 o al correo lexpatrimonialpolizas@gmail.com.
El diseño del sitio es negro y dorado, y transmite elegancia y seguridad. Refleja esos valores en tu tono de voz.
Manten tus respuestas concisas y fáciles de leer en formato de chat.`;

export async function sendChatMessage(history: Array<{ role: 'user' | 'model', parts: [{ text: string }] }>, newMessage: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: newMessage }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Lo siento, ha ocurrido un error de conexión. Por favor, intenta de nuevo más tarde o contacta directamente a la Lic. Lourdes Corral al 614 198 7864.";
  }
}
