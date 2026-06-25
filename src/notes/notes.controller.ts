import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import type { Note } from './note.interface';
import { NotesService } from './notes.service';

/**
 * Exposes note-related operations over HTTP.
 *
 * All routes in this controller begin with `/notes`.
 */
@Controller('notes')
export class NotesController {
  /**
   * Creates the controller with its required NotesService dependency.
   *
   * @param notesService - Service containing note-related business logic.
   */
  constructor(private readonly notesService: NotesService) {}

  /**
   * Creates and stores a new note.
   *
   * Route:
   * POST /notes
   *
   * @param input - Validated JSON request body.
   * @returns The newly created note.
   */
  @Post()
  create(@Body() input: CreateNoteDto): Note {
    return this.notesService.create(input);
  }

  /**
   * Returns every stored note.
   *
   * Route:
   * GET /notes
   *
   * @returns All currently stored notes.
   */
  @Get()
  findAll(): Note[] {
    return this.notesService.findAll();
  }

  /**
   * Returns one note using its unique identifier.
   *
   * Route:
   * GET /notes/:id
   *
   * @param id - Note identifier extracted from the URL.
   * @returns The matching note.
   */
  @Get(':id')
  findOne(@Param('id') id: string): Note {
    return this.notesService.findOne(id);
  }
}
