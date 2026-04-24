import OpenAI from "openai";

export interface OrthographyCheckUseCaseOptions {
  prompt: string;
}

export interface OrthographyCheckResponse {
  useScore: number;
  errors: string[];
  message: string;
}

export const orthographyCheckUseCase = async (
  openai: OpenAI,
  options: OrthographyCheckUseCaseOptions,
) => {
  const response = await openai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `
          Te seran proveidos textos con posibles errores ortograficos y gramaticales,
          Las palabras usadas deben existir en el diccionario de la Real Academia Española
          Debes de responder en formato JSON,
          tu tarea es corregirlos y retornar informacion soluciones,

          Si no hay errores, debes de retornar un mensaje de felicitaciones.

          Ejemplo de salida:
          {
            useScore: number,
            errors: string[], // ['error-> solucion']
            message: string, // usa emojis y texto para felicitar al usuario
          }
        `,
      },
      {
        role: 'user',
        content: options.prompt
      },
    ],
    model: 'gpt-4-turbo',
    max_completion_tokens: 150,
    response_format: {
      type: 'json_object',
    }
  });
  const jsonResponse = JSON.parse(response.choices[0].message.content ?? '{}') as OrthographyCheckResponse;
  return jsonResponse;
};
