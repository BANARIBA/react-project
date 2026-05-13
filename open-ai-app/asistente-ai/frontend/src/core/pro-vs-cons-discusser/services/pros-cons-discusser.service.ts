import { assistantAIBackend } from "../../../shared/api/axios.api";
import type { ProsConsDiscusserResponse } from "../interfaces";

export const prosConsDiscusserAIAgent = async (prompt: string) => {
  try {
    const { data } = await assistantAIBackend.post<ProsConsDiscusserResponse>(
      `gpt-pros-cons-disscuser/generate-comparison`,
      {
        prompt: prompt,
        maxTokens: 450,
      },
    );
    return {
        ok: true,
        content: data.content,
    }
  } catch {
    return {
      ok: false,
      content:
        "Hubo un error al procesar tu solicitud. Por favor, intenta nuevamente más tarde.",
    };
  }
};
