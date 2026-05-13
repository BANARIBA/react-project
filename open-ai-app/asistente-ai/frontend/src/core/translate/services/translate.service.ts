import { assistantAIBackend } from "../../../shared/api/axios.api";

export const generateTranslationWithAIAgent = async (translationDto: {
  text: string;
  lang: string;
}) => {
  try {
    const { data } = await assistantAIBackend.post<{ traduction: string }>(
      `/translate/generate-translation`,
      translationDto,
    );
    return {
      ok: true,
      traduction: data.traduction,
      message: "",
    };
  } catch {
    return {
      ok: false,
      traduction: "",
      message: "Error al generar la traducción",
    };
  }
};
