import { google } from 'googleapis';
import { z } from 'zod';
import { StructuredTool } from '@langchain/core/tools';
import { Config } from '@unifig/core';
import { GoogleDriveOptions } from './google-drive.options';

export class SearchDriveTool extends StructuredTool {
  private readonly _api = google.drive({
    version: 'v3',
    auth: new google.auth.GoogleAuth({
      credentials: {
        client_email: Config.getValues(GoogleDriveOptions).clientEmail,
        private_key: Config.getValues(GoogleDriveOptions).privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/drive.readonly'],
    }),
  });

  readonly name = 'search_google_drive';
  readonly description = "Search files in the user's Google Drive by name";

  readonly schema = z.object({
    query: z.string().describe('Search query for the file name'),
  });

  async _call({ query }: { query: string }) {
    const res = await this._api.files.list({
      q: `name contains '${query}'`,
      pageSize: 5,
      fields: 'files(id, name, mimeType, webViewLink)',
    });

    const files = res.data.files ?? [];
    if (!files.length) {
      return 'No files found.';
    }

    return files.map((f) => `${f.name} (${f.webViewLink})`).join('\n');
  }
}
