import { GoogleGenAI } from "@google/genai";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getServerEnv } from "@/server/env";

export interface ProviderGenerateInput {
  readonly model: string;
  readonly apiKey: string;
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly timeoutMs: number;
  readonly jsonMode: boolean;
  readonly maxOutputTokens?: number;
  readonly temperature?: number;
}

export interface ProviderGenerateOutput {
  readonly text: string;
  readonly safetyBlocked: boolean;
}

export type GeminiCaller = (input: ProviderGenerateInput) => Promise<ProviderGenerateOutput>;

export interface WorkersAiFallbackInput {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly model: string;
}

export type WorkersAiFallbackCaller = (input: WorkersAiFallbackInput) => Promise<string | null>;

const DEFAULT_WORKERS_AI_MODEL = "@cf/meta/llama-3.1-8b-instruct";

export const callGeminiModel: GeminiCaller = async (
  input: ProviderGenerateInput,
): Promise<ProviderGenerateOutput> => {
  const ai = new GoogleGenAI({
    apiKey: input.apiKey,
    httpOptions: {
      apiVersion: "v1beta",
      timeout: input.timeoutMs,
    },
  });

  const response = await ai.models.generateContent({
    model: input.model,
    contents: input.userPrompt,
    config: {
      systemInstruction: input.systemPrompt,
      abortSignal: AbortSignal.timeout(input.timeoutMs),
      ...(input.jsonMode ? { responseMimeType: "application/json" } : {}),
      ...(input.maxOutputTokens !== undefined ? { maxOutputTokens: input.maxOutputTokens } : {}),
      ...(input.temperature !== undefined ? { temperature: input.temperature } : {}),
    },
  });

  const finishReason = String(response.candidates?.[0]?.finishReason ?? "");
  const blockReason = response.promptFeedback?.blockReason;
  const safetyBlocked = Boolean(blockReason) || finishReason === "SAFETY";

  return {
    text: typeof response.text === "string" ? response.text : "",
    safetyBlocked,
  };
};

interface WorkersAiBinding {
  readonly run: (
    model: string,
    payload: {
      readonly messages: readonly {
        readonly role: "system" | "user";
        readonly content: string;
      }[];
    },
  ) => Promise<unknown>;
}

const isWorkersAiBinding = (value: unknown): value is WorkersAiBinding =>
  typeof value === "object" &&
  value !== null &&
  "run" in value &&
  typeof (value as { readonly run?: unknown }).run === "function";

export const resolveWorkersAiFallbackModel = (): string =>
  getServerEnv().AI_WORKERS_FALLBACK_MODEL?.trim() || DEFAULT_WORKERS_AI_MODEL;

export const callCloudflareWorkersAiFallback: WorkersAiFallbackCaller = async (
  input: WorkersAiFallbackInput,
): Promise<string | null> => {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const envRecord = env as Record<string, unknown>;
    const binding = envRecord.AI;
    if (!isWorkersAiBinding(binding)) {
      return null;
    }

    const raw = await binding.run(input.model, {
      messages: [
        { role: "system", content: input.systemPrompt },
        { role: "user", content: input.userPrompt },
      ],
    });

    if (typeof raw === "string" && raw.trim() !== "") {
      return raw;
    }
    if (typeof raw === "object" && raw !== null && "response" in raw) {
      const responseText = (raw as { readonly response?: unknown }).response;
      return typeof responseText === "string" && responseText.trim() !== "" ? responseText : null;
    }
    return null;
  } catch {
    return null;
  }
};
