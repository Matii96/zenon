import { CommandFactory } from 'nest-commander';
import { EnvConfigAdapter } from '@unifig/adapter-env';
import { Config, toJSON } from '@unifig/core';
import { toTable } from '@unifig/validation-presenter-table';
import { GoogleDriveOptions } from './agent-tools/google-drive/google-drive.options';
import { AppOptions } from './app.options';

async function bootstrap() {
  const configError = await Config.register({
    templates: [AppOptions, GoogleDriveOptions],
    adapter: new EnvConfigAdapter({ envFilesPaths: ['.env.example', '.env'] }),
  });
  if (configError) {
    console.error(process.env.NODE_ENV === 'prod' ? toJSON(configError) : toTable(configError));
    process.exit(1);
  }

  const { AppModule } = await import('./app.module.js');

  await CommandFactory.run(AppModule);
}

// eslint-disable-next-line @typescript-eslint/no-floating-promises
bootstrap();
