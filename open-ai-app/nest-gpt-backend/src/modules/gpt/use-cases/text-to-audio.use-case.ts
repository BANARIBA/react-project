import OpenAI from "openai";
import * as path from 'path';
import * as fs from 'fs';

interface Options {
    prompt: string;
    voice?: string;
}

export const textToAudioUseCase = async (open_ai: OpenAI, options: Options) => {
    const voices = {
        nova: 'nova',
        alloy: 'alloy',
        echo: 'echo',
        fable: 'fable',
        harmony: 'harmony',
        ash:  'ash',
        ballad: 'ballad',
        coral: 'coral',
        sage: 'sage',
        shimmer: 'shimmer',
        verse: 'verse',
        marin: 'marin',
        cedar: 'cedar',
    };
    const selectedVoice = voices[options.voice as keyof typeof voices] ?? 'nova';
    const folderPath = path.resolve(__dirname, '../../../../generated/audios');
    const speechFile = path.resolve(`${folderPath}/${Date.now()}.mp3`);
    const mp3 = await open_ai.audio.speech.create({
        model: 'tts-1',
        voice: selectedVoice,
        input: options.prompt,
        response_format: 'mp3',
    });
    const buffer = Buffer.from(await mp3.arrayBuffer());
    fs.writeFileSync(speechFile, buffer);
    fs.mkdirSync(folderPath, { recursive: true });
    return speechFile;
}