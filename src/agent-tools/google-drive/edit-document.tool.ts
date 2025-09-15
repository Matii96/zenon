import { google } from 'googleapis';
import { z } from 'zod';
import { StructuredTool } from '@langchain/core/tools';
import { Config } from '@unifig/core';
import { GoogleDriveOptions } from './google-drive.options';

export class EditDocTool extends StructuredTool {
  private readonly _api = google.docs({
    version: 'v1',
    auth: new google.auth.GoogleAuth({
      credentials: {
        client_email: Config.getValues(GoogleDriveOptions).clientEmail,
        private_key: Config.getValues(GoogleDriveOptions).privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/drive', 'https://www.googleapis.com/auth/documents'],
    }),
  });

  readonly name = 'replace_google_doc';
  readonly description =
    'Replaces the entire content of a Google Doc with new text. Remember about formatting of the document';

  readonly schema = z.object({
    docId: z.string().describe('The ID of the Google Doc'),
    text: z.string().describe('The text to append'),
  });

  async _call({ docId, text }: { docId: string; text: string }) {
    const doc = await this._api.documents.get({ documentId: docId });
    const endIndex = doc.data.body?.content?.[doc.data.body.content.length - 1].endIndex;

    const requests: any[] = [];
    if (endIndex && endIndex > 1) {
      requests.push({
        deleteContentRange: {
          range: {
            startIndex: 1,
            endIndex: endIndex - 1,
          },
        },
      });
    }

    requests.push({
      insertText: {
        location: { index: 1 },
        text,
      },
    });

    await this._api.documents.batchUpdate({
      documentId: docId,
      requestBody: { requests },
    });

    return `Text appended to document ${docId}`;
  }
}
