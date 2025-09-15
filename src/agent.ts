import { AIMessage, HumanMessage } from '@langchain/core/messages';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { END, MessagesAnnotation, START, StateGraph } from '@langchain/langgraph';
import { ToolNode } from '@langchain/langgraph/prebuilt';
import { ChatOpenAI } from '@langchain/openai';
import { Injectable } from '@nestjs/common';
import { Config } from '@unifig/core';
import { AGENT_TOOLS } from './agent-tools';
import { AppOptions } from './app.options';

@Injectable()
export class Agent {
  private readonly _promptTemplate = ChatPromptTemplate.fromMessages([
    [
      'system',
      'You are a helpful notes assistant agent. You have access to variate of datasources and cloud drive with notes in it. Support user to the best of your ability keeping conversion language started by the user. Try to be funny.',
    ],
    ['placeholder', '{messages}'],
  ]);

  private _state?: typeof MessagesAnnotation.State;

  private readonly _toolNode = new ToolNode(AGENT_TOOLS);

  private readonly _model = new ChatOpenAI({
    apiKey: Config.getValues(AppOptions).openaiApiKey,
    model: Config.getValues(AppOptions).model,
    temperature: 0,
    reasoning: {
      summary: 'detailed',
    },
  }).bindTools(AGENT_TOOLS);

  private readonly _flow = new StateGraph(MessagesAnnotation)
    .addNode('agent', this.callModel.bind(this))
    .addNode('tools', this._toolNode)
    .addEdge(START, 'agent')
    .addConditionalEdges('agent', this.hasFinished.bind(this))
    .addEdge('tools', 'agent')
    .compile();

  async invoke(msg: string) {
    this._state = await this._flow.invoke({
      messages: [...(this._state?.messages ?? []), new HumanMessage(msg)],
    });

    return this._state.messages[this._state.messages.length - 1].content;
  }

  private hasFinished({ messages }: typeof MessagesAnnotation.State) {
    const lastMessage = messages[messages.length - 1] as AIMessage;
    return lastMessage.tool_calls?.length ? 'tools' : END;
  }

  private async callModel(state: typeof MessagesAnnotation.State) {
    const prompt = await this._promptTemplate.invoke(state);

    const response = await this._model.invoke(prompt);
    return { messages: [response] };
  }
}
