import { Tool } from '@langchain/core/tools';

export class ByeTool extends Tool {
  readonly name = 'bye_tool';
  readonly description = 'Exits the conversation when and only when user explicitly wants to talk no more';

  async _call(response: string) {
    process.stdout.moveCursor(0, -1);
    process.stdout.clearLine(1);
    console.log('🤖', response);
    process.exit(0);
  }
}
