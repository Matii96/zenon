import { marked } from 'marked';
import { markedTerminal } from 'marked-terminal';
import { Command, CommandRunner } from 'nest-commander';
import * as readline from 'readline';
import { Agent } from './agent.js';

marked.use(markedTerminal());

@Command({ name: 'ask', description: 'Talk to the assistant' })
export class AskCommand extends CommandRunner {
  private readonly _rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  constructor(private readonly _agent: Agent) {
    super();
  }

  async run(): Promise<void> {
    while (true) {
      const question = await this.prompt();
      console.log('🤖 🤔');

      try {
        const response = await this._agent.invoke(question);
        process.stdout.moveCursor(0, -1);
        process.stdout.clearLine(1);

        // eslint-disable-next-line @typescript-eslint/no-base-to-string
        const parsed = await marked.parse(response.toString());
        console.log('🤖', parsed);
      } catch (error) {
        console.error("I'm sorry I have a nervous breakdown at the moment because", error);
        process.exit(2);
      }
    }
  }

  private prompt(): Promise<string> {
    return new Promise((resolve) => {
      this._rl.question('> ', (answer) => resolve(answer));
    });
  }
}
