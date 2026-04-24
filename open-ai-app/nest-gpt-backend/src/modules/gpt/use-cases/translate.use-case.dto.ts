import OpenAI from "openai";

export interface TranslationUseCaseOptions {
  prompt: string;
  lang: string;
}

export const translateTextUseCase = async (
  openai: OpenAI,
  options: TranslationUseCaseOptions,
): Promise<{ message: string }> => {
  const response = await openai.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `
          Eres un traductor profesional.
          Tu tarea es traducir el texto recibido al idioma indicado por el usuario.
          Debes responder únicamente con el texto traducido, sin explicaciones, sin comillas y sin mensajes adicionales.
        `.trim(),
      },
      {
        role: 'user',
        content: options.prompt,
      }
    ],
    model: 'gpt-4-turbo',
    max_completion_tokens: 150,
  });
  return { message: response.choices[0].message.content ?? "" };
}