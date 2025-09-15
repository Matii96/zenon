import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { From } from '@unifig/core';

export class GoogleDriveOptions {
  @From('GOOGLE_SHEETS_CLIENT_EMAIL')
  @IsEmail()
  clientEmail!: string;

  @From('GOOGLE_SHEETS_PRIVATE_KEY')
  @IsString()
  @IsNotEmpty()
  privateKey!: string;
}
