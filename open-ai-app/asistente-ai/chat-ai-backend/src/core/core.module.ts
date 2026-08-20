import { Module } from '@nestjs/common';
import { OpenAiConnectionService } from './services/open-ai-connection.service';
import { ClaudeAiConnectionService } from './services/claude-ai-connection.service';

@Module({
  providers: [OpenAiConnectionService, ClaudeAiConnectionService],
})
export class CoreModule {}
