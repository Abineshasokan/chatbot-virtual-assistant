
import type { Chat } from '@google/genai';

/**
 * Sends a message to the Gemini model using an existing chat session.
 * @param chat - The initialized chat session instance.
 * @param message - The user's message to send.
 * @returns The text response from the model.
 */
export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
  try {
    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    // Use a more specific error message based on the error type.
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    if (errorMessage.includes('API key')) {
        throw new Error("Authentication error: Invalid Gemini API Key. Please ensure it is correctly configured in your environment secrets.");
    }

    if (errorMessage.includes('Rpc failed') || errorMessage.includes('xhr error')) {
      throw new Error("Connection Error: Failed to reach the AI service. This could be due to a network issue or a misconfigured API key. Please check your network connection and API key.");
    }
    
    throw new Error("Failed to get a response from the AI. An unexpected error occurred.");
  }
};