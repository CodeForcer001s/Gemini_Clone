// Import required modules using ES Module syntax
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';

// Use import.meta.env to access environment variables
const apiKey = "AIzaSyCUZ75mByog0CWy6H_yEqfJhl7VqXQraP8";  // Access API key from environment variables using import.meta.env
console.log(apiKey);

const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: 'gemini-2.0-flash',
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
  responseMimeType: 'text/plain',
};

async function run(prompt) {
  // console.log(prompt);
  const chatSession = model.startChat({
    generationConfig,
    history: [],
  });


  const result = await chatSession.sendMessage(prompt);
  console.log(result.response.text());
  return result.response.text();
}

// Export the run function as default
export default run;
