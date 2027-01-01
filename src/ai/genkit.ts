import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { xAI } from '@genkit-ai/compat-oai/xai';

// Dummy keys let `next build` initialize plugins when CI has no secrets.
const googleApiKey =
  process.env.GOOGLE_GENAI_API_KEY ||
  process.env.GOOGLE_API_KEY ||
  process.env.GEMINI_API_KEY ||
  'dummy-key';
const xaiApiKey = process.env.XAI_API_KEY || 'dummy-key';

/**
 * Initializes the Genkit framework and exports the configured `ai` object.
 */
export const ai = genkit({
  plugins: [
    googleAI({ apiVersion: 'v1beta', apiKey: googleApiKey }),
    xAI({ apiKey: xaiApiKey }),
  ],
  model: googleAI.model('gemini-1.5-flash'),
  promptDir: 'src/ai/prompts',
});