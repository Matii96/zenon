import { google } from 'googleapis';
import { z } from 'zod';
import { StructuredTool } from '@langchain/core/tools';
import { Config } from '@unifig/core';
import { GoogleDriveOptions } from './google-drive.options';

export class ReadDocTool extends StructuredTool {
  private readonly _api = google.docs({
    version: 'v1',
    auth: new google.auth.GoogleAuth({
      credentials: {
        client_email: Config.getValues(GoogleDriveOptions).clientEmail,
        private_key: Config.getValues(GoogleDriveOptions).privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/drive', 'https://www.googleapis.com/auth/documents.readonly'],
    }),
  });

  readonly name = 'read_google_doc';
  readonly description = 'Reads and returns the full text content of a Google Doc';

  readonly schema = z.object({
    docId: z.string().describe('The ID of the Google Doc'),
  });

  async _call({ docId }: { docId: string }) {
    const res = await this._api.documents.get({ documentId: docId });

    const content = res.data.body?.content || [];

    const contentText = content
      .map((c) => c.paragraph?.elements?.map((e) => e.textRun?.content || '').join(''))
      .join('\n');

    return contentText.trim() || 'Document is empty.';
  }
}
