import { ByeTool } from './bye.tool';
import { EditDocTool } from './google-drive/edit-document.tool';
import { ReadDocTool } from './google-drive/read-document.tool';
import { SearchDriveTool } from './google-drive/search.tool';
import { MediaGenerationTool } from './media-generation/media-generation.tool';
import { WEB_SEARCH } from './web-search.tool';

export const AGENT_TOOLS = [
  WEB_SEARCH,
  new ByeTool(),
  new SearchDriveTool(),
  new EditDocTool(),
  new ReadDocTool(),
  new MediaGenerationTool(),
];
