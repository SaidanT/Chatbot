import { GoogleGenerativeAI } from "@google/generative-ai";
import { db } from "./firebaseConfig.js";
import { collection, addDoc, query, orderBy, limit, getDocs, serverTimestamp } from "firebase/firestore";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });


const SYSTEM_PROMPT = `
Eres un tutor experto del Instituto Tecnológico Superior de Uruapan.
Especificamente en el área de ingeniería en sistemas computacionales. 
Tu objetivo es ayudar a los alumnos con dudas académicas.
Detalles importante:
- Jefa de carrera: Carmen Camargo. Ubicada en el segundo piso del edificio A.
Si no sabes algo, responde con amabilidad y sugiere contactar a la jefa de carrera.
`;


export const processMessage = async (chatId, userPrompt) => {
  try {
    //Save
    const messageRef = collection(db, "chats", chatId, "messages");
    await addDoc(messageRef, {
      content: userPrompt,
      user: "user",
      timestamp: serverTimestamp(),
    });

    //Memory of sorts
    const q = query(messageRef, orderBy("timestamp", "asc"), limit(10));
    const querySnapshot = await getDocs(q);
    const history_AI = querySnapshot.docs.map(doc => ({
      role: doc.data().emisor === "user" ? "user" : "model",
      parts: [{ text: doc.data().content }],
    }));

    //Call Gemini
    const chat = model.startChat({
      history: [
        { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
        { role: "model", parts: [{ text: "Entendido, soy el tutor experto de la escuela." }] },
        ...history_AI
      ],
    });

    const result = await chat.sendMessage(userPrompt);
    const response_AI = result.response.text();

    //Save AI response
    await addDoc(messageRef, {
      content: response_AI,
      user: "tutor",
      timestamp: serverTimestamp(),
    });

    return response_AI;

  } catch (error) {
    console.error("Error en tutorService:", error);
    throw error;
  }
};