import { IsNotEmpty, IsString } from 'class-validator';
import { From, Secret } from '@unifig/core';

export class AppOptions {
  @From('MODEL')
  @IsString()
  @IsNotEmpty()
  model: string;

  @From('OPENAI_API_KEY')
  @IsString()
  @IsNotEmpty()
  @Secret()
  openaiApiKey: string;

  @From('TAVILY_API_KEY')
  @IsString()
  @IsNotEmpty()
  @Secret()
  tavilyApiKey: string;
}
