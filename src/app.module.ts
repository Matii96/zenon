import { Module } from '@nestjs/common';
import { ConfigModule } from '@unifig/nest';
import { Agent } from './agent.js';
import { AppOptions } from './app.options.js';
import { AskCommand } from './ask.handler.js';

@Module({
  imports: [ConfigModule.forFeature(AppOptions)],
  providers: [Agent, AskCommand],
})
export class AppModule {}
