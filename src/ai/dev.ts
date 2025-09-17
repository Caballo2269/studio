import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-long-text.ts';
import '@/ai/flows/adjust-text-tone.ts';
import '@/ai/flows/generate-text-from-prompt.ts';
import '@/ai/flows/chat.ts';
