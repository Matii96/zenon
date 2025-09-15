import { TavilySearch } from '@langchain/tavily';
import { Config } from '@unifig/core';
import { AppOptions } from '../app.options';

export const WEB_SEARCH = new TavilySearch({
  tavilyApiKey: Config.getValues(AppOptions).tavilyApiKey,
  maxResults: 5,
});
