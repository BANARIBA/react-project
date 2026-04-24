import OpenAI from "openai";

interface ProsConsDiscusserUseCaseOptions {
  prompt: string;
}

export const prosConsDiscusserUseCase = async (
  openai: OpenAI,
  options: ProsConsDiscusserUseCaseOptions,
) => {
  const response = await openai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `
          Se te dará una pregunta y tu tarea es dar una respuesta con pros y contras,
          la respuesta debe de ser en formato markdown,
          los pros y contras deben de estar en una lista,
        `
      },
      {
        role: 'user',
        content: options.prompt,
      },
    ],
    model: 'gpt-4-turbo',
    max_completion_tokens: 450,
    response_format: {
      // type: 'json_object',
      type: 'text'
    }
  });
  return { data: response.choices[0].message.content };
}