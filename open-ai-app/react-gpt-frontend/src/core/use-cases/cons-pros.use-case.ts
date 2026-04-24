export const consProsUseCase = async (prompt: string) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_GPT_API}/pros-cons-discusser`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt: prompt }),
    });
    if (!response.ok) throw new Error('No se pudo realizar la comparacion');
    const data = await response.json() as { data: string };
    return {
      ok: true,
      useScore: 0,
      errors: [],
      message: data.data,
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