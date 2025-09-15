import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { z } from 'zod';
import { StructuredTool } from '@langchain/core/tools';
import { DallEAPIWrapper } from '@langchain/openai';
import { Config } from '@unifig/core';
import { AppOptions } from '../../app.options';

export class MediaGenerationTool extends StructuredTool {
  private readonly _dir = './out';

  private readonly _dalle = new DallEAPIWrapper({
    model: 'dall-e-3',
    size: '1024x1024',
    dallEResponseFormat: 'b64_json',
    openAIApiKey: Config.getValues(AppOptions).openaiApiKey,
  });

  readonly name = 'generate_image_from_text';
  readonly description = 'Generates image based on text description. The image is later saved to the disk';

  readonly schema = z.object({
    description: z.string().describe('The description of image to generate'),
    filename: z.string().describe('The name of file to generate. Should be with .png extension'),
  });

  async _call({ description, filename }: { description: string; filename: string }) {
    try {
      const result = await this._dalle.invoke(description);

      if (!existsSync(this._dir)) {
        mkdirSync(this._dir);
      }
      writeFileSync(join(this._dir, filename), Buffer.from(result, 'base64'));

      return `Image saved to ${join(this._dir, filename)}`;
    } catch (error) {
      console.error(error);
      return 'Could not generate image due to error';
    }
  }
}
