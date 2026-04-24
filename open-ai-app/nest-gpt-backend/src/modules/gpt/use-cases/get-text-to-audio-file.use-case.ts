import * as path from 'node:path';
import * as fs from 'node:fs';

export const getTextToAudioFileUseCase = (fileId: string) => {
  const filePath = path.resolve(__dirname, '../../../../generated/audios',  `${fileId}.mp3`);
  if (!fs.existsSync(filePath)) return '';
    return filePath;
}
