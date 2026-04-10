
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedStudyData, StudyLevel } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateStudyMaterial = async (topic: string, level: StudyLevel): Promise<GeneratedStudyData> => {
  const systemInstruction = `Você é um professor didático e claro, especializado em criar materiais de estudo para o nível de Ensino ${level}. Gere um material de estudo e uma prova, em português, sobre um tema fornecido. O material deve ser fácil de entender e dividido em seções com títulos. Inclua links externos para aprofundamento (vídeos ou artigos). A prova deve ter 30 perguntas de múltipla escolha. Retorne o resultado em JSON.`;
  const contents = `Gere um material de estudo, com links para vídeos e artigos, e um quiz sobre o seguinte tema: ${topic}.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            studyMaterial: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                sections: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      heading: { type: Type.STRING },
                      content: { type: Type.STRING },
                    },
                    required: ["heading", "content"],
                  },
                },
                links: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      text: { type: Type.STRING },
                      url: { type: Type.STRING },
                    },
                    required: ["text", "url"],
                  },
                },
              },
               required: ["title", "sections", "links"],
            },
            quizQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  answer: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                },
                required: ["question", "options", "answer", "explanation"],
              },
            },
          },
          required: ["studyMaterial", "quizQuestions"],
        },
      },
    });

    const jsonString = response.text;
    const parsedData: GeneratedStudyData = JSON.parse(jsonString);
    return parsedData;

  } catch (error) {
    console.error("Error generating study material:", error);
    throw new Error("Failed to generate study material. Please check the topic and try again.");
  }
};