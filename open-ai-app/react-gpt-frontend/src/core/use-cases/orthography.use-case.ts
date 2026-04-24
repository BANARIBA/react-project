import type { OrthographyCheckResponse } from "../../interfaces";

export const orthographyUseCase = async (prompt: string): Promise<{
  useScore: number;
  errors: string[];
  message: string;
  ok: boolean;
}> => {
  try {
    const response = await fetch(`${import.meta.env.VITE_GPT_API}/orthography-check`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt: prompt }),
    });
    if (!response.ok) throw new Error('No se pudo realizar la correccion');
    const data = await response.json() as OrthographyCheckResponse;
    return {
      ok: true,
      ...data,
    };
  } catch (error) {
    return {
      ok: false,
      useScore: 0,
      errors: [],
      message: `No se pudo realizar la correccion, ${error}`,
    }
  }
}