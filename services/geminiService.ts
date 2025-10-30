
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Dish, ImageStyle } from '../types';
import { dataUriToParts } from '../utils';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    console.error("API_KEY environment variable not set.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY! });

export async function parseMenu(menuText: string): Promise<Dish[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Parse the following restaurant menu text and extract the dish names and descriptions. Ignore prices, categories, and any non-dish text. Provide the output as a clean JSON array. Menu: ${menuText}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: {
                type: Type.STRING,
                description: 'The name of the dish.',
              },
              description: {
                type: Type.STRING,
                description: 'A brief description of the dish.',
              },
            },
            required: ["name", "description"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedDishes = JSON.parse(jsonText);
    return parsedDishes as Dish[];
  } catch (error) {
    console.error("Error parsing menu:", error);
    throw new Error("Failed to parse the menu. Please check the format and try again.");
  }
}

function getStylePrompt(style: ImageStyle): string {
    switch (style) {
        case ImageStyle.Rustic:
            return 'moody lighting, dark wooden table, rustic, slightly desaturated, cinematic, gourmet plating.';
        case ImageStyle.Modern:
            return 'bright and airy, minimalist white plate, clean marble background, modern restaurant setting, vibrant colors, sharp focus.';
        case ImageStyle.Social:
            return 'top-down flat lay shot, Instagram style, vibrant colors, interesting textures, on a stylish, clean surface with minimal props.';
        default:
            return '';
    }
}

export async function generateFoodImage(dish: Dish, style: ImageStyle): Promise<{imageUrl: string, mimeType: string}> {
    const stylePrompt = getStylePrompt(style);
    const fullPrompt = `A realistic, stunning, high-end professional food photograph of "${dish.name}", which is described as "${dish.description}". The style should be: ${stylePrompt}`;

    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '4:3',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const image = response.generatedImages[0];
        const base64ImageBytes = image.image.imageBytes;
        const mimeType = 'image/jpeg';
        return { imageUrl: `data:${mimeType};base64,${base64ImageBytes}`, mimeType };
    }
    throw new Error("Image generation failed.");
}


export async function editFoodImage(originalImageDataUri: string, editPrompt: string): Promise<{imageUrl: string, mimeType: string}> {
    const { base64, mimeType } = dataUriToParts(originalImageDataUri);

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                {
                    inlineData: {
                        data: base64,
                        mimeType: mimeType,
                    },
                },
                {
                    text: editPrompt,
                },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            const newMimeType = part.inlineData.mimeType;
            return { imageUrl: `data:${newMimeType};base64,${base64ImageBytes}`, mimeType: newMimeType };
        }
    }

    throw new Error("Image editing failed to produce a new image.");
}
