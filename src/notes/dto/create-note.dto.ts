import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

/**
 * Describes the JSON body accepted when creating a note.
 *
 * NestJS validates instances of this class before passing them
 * to the controller when the global ValidationPipe is enabled.
 */
export class CreateNoteDto {
  /**
   * Short human-readable title of the note.
   *
   * @example "NestJS dependency injection"
   */
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title!: string;

  /**
   * Main textual content of the note.
   *
   * @example "NestJS creates AppService and injects it into AppController."
   */
  @IsString()
  @IsNotEmpty()
  @MaxLength(10_000)
  body!: string;
}
