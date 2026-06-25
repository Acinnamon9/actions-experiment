import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotesModule } from './notes/notes.module';

/**
 * Root module of the NestJS application.
 *
 * NestJS begins constructing the application dependency graph
 * from this module.
 */
@Module({
  imports: [NotesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
