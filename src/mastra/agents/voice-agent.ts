import { Agent } from "@mastra/core/agent";
import { openai } from "@ai-sdk/openai";
import { playAudio, getMicrophoneStream } from "@mastra/node-audio";
import { GeminiLiveVoice } from "@mastra/voice-google-gemini-live";

export const voiceAgent = new Agent({
  name: "Voice Agent",
  instructions:
    "You are a voice assistant that can help users with their tasks.",
  model: openai("gpt-4o"),
  voice: new GeminiLiveVoice({
    // Live API mode
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
    model: "gemini-2.0-flash-exp",
    speaker: "Puck",
    debug: true,
    // Vertex AI alternative:
    // vertexAI: true,
    // project: 'your-gcp-project',
    // location: 'us-central1',
    // serviceAccountKeyFile: '/path/to/service-account.json',
  }),
});

// Connect before using speak/send
// await voiceAgent.voice.connect();

// // Listen for agent audio responses
// voiceAgent.voice.on("speaker", ({ audio }) => {
//   playAudio(audio);
// });

// // Listen for text responses and transcriptions
// voiceAgent.voice.on("writing", ({ text, role }) => {
//   console.log(`${role}: ${text}`);
// });

// // Initiate the conversation
// await voiceAgent.voice.speak("How can I help you today?");

// // Send continuous audio from the microphone
// const micStream = getMicrophoneStream();
// await voiceAgent.voice.send(micStream);