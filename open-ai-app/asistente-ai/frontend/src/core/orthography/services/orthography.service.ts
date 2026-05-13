import { assistantAIBackend } from "../../../shared/api/axios.api";
import type { OrthographyResponse } from "../interfaces";

export const correctionsUsiungAIAgent = async (
  prompt: string,
): Promise<OrthographyResponse> => {
  try {
    const { data } = await assistantAIBackend.post<OrthographyResponse>(
      `orthography/check`,
      {
        prompt: prompt,
        maxTokens: 150,
      },
    );
    return data;
  } catch {
    return {
      ok: false,
      userScore: 0,
      errors: [],
      message:
        "Hubo un error al procesar tu solicitud. Por favor, intenta nuevamente más tarde.",
    };
  }
};
