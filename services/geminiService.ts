import { GoogleGenAI, Type } from "@google/genai";
import { Inspiration, ConceptEvaluation, Script, Project, StoryboardPanel, Shot, CharacterProfile, MarketingMaterials } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = "gemini-2.5-flash";

const SCRIPT_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        episode: { type: Type.INTEGER, description: "The episode number." },
        title: { type: Type.STRING, description: "A catchy title for this specific episode." },
        logline: { type: Type.STRING, description: "A one-sentence summary of this episode's plot." },
        scenes: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    scene_number: { type: Type.INTEGER },
                    setting: { type: Type.STRING },
                    description: { type: Type.STRING },
                    dialogue: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                character: { type: Type.STRING },
                                line: { type: Type.STRING }
                            }
                        }
                    }
                }
            }
        },
        cliffhanger: { type: Type.STRING, description: "A short, punchy cliffhanger." }
    }
};

const parseJsonSafely = (jsonText: string) => {
    // Trim and remove potential markdown backticks `...` or ```json ... ```
    const textToParse = jsonText.trim().replace(/^```(?:json)?\s*|```\s*$/g, '');

    try {
        return JSON.parse(textToParse);
    } catch (error) {
        console.error("Failed to parse JSON string:", textToParse);
        console.error("Original parsing error:", error);
        throw new Error("The API returned a malformed JSON response that could not be parsed.");
    }
};


export const getInspirationForGenre = async (genre: string): Promise<Inspiration[]> => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `Generate a list of 3 diverse and compelling concepts for a short-form vertical video series in the "${genre}" genre. For each concept, provide a catchy title, a one-sentence logline, a few relevant themes, and a potential hook to grab the viewer's attention in the first 3 seconds.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING },
                            logline: { type: Type.STRING },
                            themes: {
                                type: Type.ARRAY,
                                items: { type: Type.STRING }
                            },
                            potential_hook: { type: Type.STRING }
                        }
                    }
                }
            }
        });
        return parseJsonSafely(response.text) as Inspiration[];
    } catch (error) {
        console.error(`Error fetching inspiration for genre ${genre}:`, error);
        throw new Error(`Failed to generate inspiration for ${genre} from API.`);
    }
};

export const evaluateConcept = async (title: string, logline: string): Promise<ConceptEvaluation> => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `Evaluate the following short-form series concept. Provide a viability score from 1-100 based on potential audience engagement and trend alignment. Also, provide constructive feedback and specific improvement suggestions. Concept Title: "${title}", Logline: "${logline}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.INTEGER },
                        feedback: { type: Type.STRING },
                        improvement_suggestions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        }
                    }
                }
            }
        });
        return parseJsonSafely(response.text) as ConceptEvaluation;
    } catch (error) {
        console.error("Error evaluating concept:", error);
        throw new Error("Failed to evaluate concept with API.");
    }
};


export const generatePitch = async (title: string, logline: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `Flesh out the following concept for a short-form vertical video series into a compelling pitch (3-4 paragraphs). The pitch should elaborate on the logline, introduce the main characters and their core conflicts, describe the world or setting, and hint at the overarching season arc. Title: "${title}", Logline: "${logline}"`
        });
        return response.text;
    } catch (error) {
        console.error("Error generating pitch:", error);
        throw new Error("Failed to generate pitch with API.");
    }
};

export const generatePilotScript = async (pitch: string, details: string, length: string): Promise<Script> => {
    try {
        const prompt = `Generate a pilot script for a short-form vertical video series. The script should be approximately ${length} long. It needs to establish the world and main characters based on the provided pitch and details. End with a strong hook or cliffhanger.

        **Pitch:**
        ${pitch}
        
        **Creator's Details:**
        ${details}
        `;

        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: SCRIPT_SCHEMA
            }
        });
        const script = parseJsonSafely(response.text) as Script;
        script.episode = 1; // Pilot is always episode 1
        return script;
    } catch (error) {
        console.error("Error generating pilot script:", error);
        throw new Error("Failed to generate pilot script with API.");
    }
};


export const generateScript = async (project: Project, episodeNumber: number): Promise<Script> => {
    try {
        const previousScripts = project.scripts.slice(-2); // Get last two scripts for context
        const context = previousScripts.map(s => `Episode ${s.episode} summary: ${s.logline} It ended with the cliffhanger: "${s.cliffhanger}"`).join('\n');
        
        const pilotContext = project.pilotScript ? `The pilot episode established: ${project.pilotScript.logline}` : '';

        const prompt = `Generate a script for Episode ${episodeNumber} of a short-form vertical video series titled "${project.title}".
        The episode should be approximately ${project.episodeLength} long.
        
        **Series Pitch:**
        ${project.pitch}
        
        **${pilotContext}**
        
        **Previous Events Context:**
        ${context || "This is the first episode after the pilot."}
        
        Based on the context, write a script for the next episode that continues the story, develops the characters, and ends with a new, compelling cliffhanger.`;

        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: SCRIPT_SCHEMA
            }
        });
        const script = parseJsonSafely(response.text) as Script;
        script.episode = episodeNumber; // Ensure episode number is correct
        return script;
    } catch (error) {
        console.error("Error generating script:", error);
        throw new Error("Failed to generate script with API.");
    }
};

export const generateStoryboard = async (script: Script): Promise<StoryboardPanel[]> => {
    try {
        const prompt = `Based on the following script for a vertical video, generate a storyboard. For each key action or dialogue moment, create a panel with a description, a suggested shot type (e.g., Medium Shot, Close Up), and a camera angle.

        **Episode ${script.episode}: ${script.title}**
        **Logline:** ${script.logline}
        --- SCRIPT ---
        ${script.scenes.map(s => `SCENE ${s.scene_number} - ${s.setting.toUpperCase()}\n${s.description}\n${s.dialogue.map(d => `${d.character}: ${d.line}`).join('\n')}`).join('\n\n')}
        --- END SCRIPT ---
        
        Generate about 8-12 panels.`;

        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            panel_number: { type: Type.INTEGER },
                            shot_type: { type: Type.STRING },
                            description: { type: Type.STRING, description: "Visual description of the action, characters, and setting in the panel." },
                            camera_angle: { type: Type.STRING }
                        }
                    }
                }
            }
        });
        return parseJsonSafely(response.text) as StoryboardPanel[];
    } catch (error) {
        console.error("Error generating storyboard:", error);
        throw new Error("Failed to generate storyboard with API.");
    }
};

export const generateShotList = async (script: Script): Promise<Shot[]> => {
    try {
        const prompt = `Create a detailed shot list for the following vertical video script. Each shot should include the location/setting, shot type, a brief description of the action, and suggested equipment.

        **Episode ${script.episode}: ${script.title}**
        --- SCRIPT ---
        ${script.scenes.map(s => `SCENE ${s.scene_number} - ${s.setting.toUpperCase()}\n${s.description}\n${s.dialogue.map(d => `${d.character}: ${d.line}`).join('\n')}`).join('\n\n')}
        --- END SCRIPT ---`;

        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            shot_number: { type: Type.INTEGER },
                            location: { type: Type.STRING },
                            shot_type: { type: Type.STRING },
                            description: { type: Type.STRING },
                            equipment_needed: { type: Type.ARRAY, items: { type: Type.STRING } }
                        }
                    }
                }
            }
        });
        return parseJsonSafely(response.text) as Shot[];
    } catch (error) {
        console.error("Error generating shot list:", error);
        throw new Error("Failed to generate shot list with API.");
    }
};


export const generateCharacterBreakdowns = async (project: Project): Promise<CharacterProfile[]> => {
    try {
        const prompt = `Based on the series pitch and pilot script, generate detailed character breakdowns for the 2-3 main characters. For each character, provide their name, a detailed description of their personality and motivations, a list of key traits, and a short, tailored audition script (2-3 lines of dialogue) that reveals their personality.

        **Series Pitch:**
        ${project.pitch}
        
        **Pilot Script Logline:**
        ${project.pilotScript?.logline}
        `;

        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            description: { type: Type.STRING },
                            key_traits: { type: Type.ARRAY, items: { type: Type.STRING } },
                            audition_script: { type: Type.STRING, description: "A short piece of dialogue for an actor to read." }
                        }
                    }
                }
            }
        });
        return parseJsonSafely(response.text) as CharacterProfile[];
    } catch (error) {
        console.error("Error generating character breakdowns:", error);
        throw new Error("Failed to generate character breakdowns with API.");
    }
};

export const generateMarketingMaterials = async (project: Project): Promise<MarketingMaterials> => {
    try {
        const prompt = `Generate marketing materials for a short-form vertical video series titled "${project.title}".

        **Series Pitch:**
        ${project.pitch}

        Based on this, generate:
        1. A list of 3 creative ideas for short (15-second) TikTok video teasers. For each, describe the idea and suggest a trending audio type that would fit.
        2. A list of 4 engaging Instagram post captions to promote the series launch.
        `;

        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                       tiktok_ideas: {
                           type: Type.ARRAY,
                           items: {
                               type: Type.OBJECT,
                               properties: {
                                   idea: { type: Type.STRING },
                                   audio_suggestion: { type: Type.STRING }
                               }
                           }
                       },
                       instagram_captions: {
                           type: Type.ARRAY,
                           items: { type: Type.STRING }
                       }
                    }
                }
            }
        });
        return parseJsonSafely(response.text) as MarketingMaterials;
    } catch (error) {
        console.error("Error generating marketing materials:", error);
        throw new Error("Failed to generate marketing materials with API.");
    }
};
