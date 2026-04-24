export const consProsStreamsUseCase = async (prompt: string) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_GPT_API}/pro-cons-discusser-stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt: prompt }),
    });
    if (!response.ok) throw new Error('No se pudo realizar la comparacion');
    const reader = response.body?.getReader();
    if (!reader) {
      console.log('No se pudo generar el reader');
      return null;
    }
    // const decoder = new TextDecoder();
    // let text = '';
    // while (true) {
    //   const { value, done } = await reader.read();
    //   if (done) {
    //     break;
    //   }
    //   const decodedChunk = decoder.decode(value, { stream: true });
    //   text += decodedChunk;
    //   console.log(text);
    // }
    return reader;
  } catch (error) {
    console.log(error);
    return null;
  }
}