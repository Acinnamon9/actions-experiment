import { Module } from '@nestjs/common';
import { NotesController } from './notes.controller';
import { NotesService } from './notes.service';

/**
 * Groups all note-related controllers and providers.
 *
 * Importing this module into AppModule makes the NotesController
 * routes available to the application.
 */
@Module({
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}
