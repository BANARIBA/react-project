export const prosConsStreamDiscusserAIAgent = async (
  prompt: string,
): Promise<
  ReadableStreamDefaultReader<Uint8Array<ArrayBuffer>> | undefined
> => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_GPT_API}/pros-cons-disscuser/generate-stream-comparison`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, maxTokens: 450 }),
      },
    );

    if (!response.ok) throw new Error("Error en la petición");
    const reader = response.body?.getReader();
    return reader;
  } catch (error) {
    throw new Error("Error al generar la comparativa", { cause: error });
  }
};

export async function* prosConsStreamDiscusserAIAgentGenerator(prompt: string, abortSignal?: AbortSignal): AsyncGenerator<string, void, unknown> {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_GPT_API}/pros-cons-disscuser/generate-stream-comparison`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, maxTokens: 450 }),
        signal: abortSignal,
      },
    );
    if (!response.ok) throw new Error("Error en la petición");
    const reader = response.body?.getReader();
    if (!reader) throw new Error("No se pudo obtener el reader");
    let fullContent: string = "";
    const decoder: TextDecoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      fullContent += chunk;
      yield fullContent;
    }
  } catch (error) {
    throw new Error("Error al generar la comparativa", { cause: error });
  }
}
