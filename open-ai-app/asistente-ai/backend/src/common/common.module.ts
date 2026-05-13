import { Module } from '@nestjs/common';
import { ChatGptConnectionService } from './ai-api-connections/chat-gpt-connection.service';
import { ConfigModule } from '@nestjs/config';
import { GeminiConnectionService } from './ai-api-connections/gemini-connection.service';
import { ClaudeConnectionService } from './ai-api-connections/claude-connetion.service';

@Module({
  imports: [ConfigModule],
  providers: [
    ChatGptConnectionService,
    GeminiConnectionService,
    ClaudeConnectionService,
  ],
  exports: [
    ChatGptConnectionService,
    GeminiConnectionService,
    ClaudeConnectionService,
  ],
})
export class CommonModule {}
