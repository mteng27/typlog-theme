import { GoogleGenAI, Type } from "@google/genai";
import { ThemeConfig, FontStyle, LayoutStyle } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateThemeFromDescription = async (description: string, currentTheme: ThemeConfig): Promise<ThemeConfig> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Create a Typlog blog theme based on this description: "${description}". 
      Return a color palette and style choices. 
      Ensure the colors provide good contrast for accessibility.
      The accent color should be distinct.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "A creative name for the theme" },
            backgroundColor: { type: Type.STRING, description: "Hex code for background" },
            surfaceColor: { type: Type.STRING, description: "Hex code for cards or secondary backgrounds" },
            textColor: { type: Type.STRING, description: "Hex code for main text" },
            mutedColor: { type: Type.STRING, description: "Hex code for secondary text/metadata" },
            accentColor: { type: Type.STRING, description: "Hex code for links and buttons" },
            fontStyle: { 
              type: Type.STRING, 
              enum: [FontStyle.SANS, FontStyle.SERIF, FontStyle.MONO],
              description: "The primary font style"
            },
            layoutStyle: {
              type: Type.STRING,
              enum: [LayoutStyle.LIST, LayoutStyle.GRID, LayoutStyle.MINIMAL],
              description: "The layout structure for the blog index"
            },
            borderRadius: { type: Type.NUMBER, description: "Border radius in pixels (0-20)" }
          },
          required: ["name", "backgroundColor", "surfaceColor", "textColor", "mutedColor", "accentColor", "fontStyle", "layoutStyle", "borderRadius"]
        }
      }
    });

    const generated = JSON.parse(response.text || "{}");
    
    // Merge with defaults to ensure safety
    return {
      ...currentTheme,
      ...generated,
      // Ensure enums match exactly if the model hallucinates slightly (though schema helps)
      fontStyle: Object.values(FontStyle).includes(generated.fontStyle) ? generated.fontStyle : FontStyle.SANS,
      layoutStyle: Object.values(LayoutStyle).includes(generated.layoutStyle) ? generated.layoutStyle : LayoutStyle.LIST,
    };

  } catch (error) {
    console.error("Failed to generate theme:", error);
    throw error;
  }
};