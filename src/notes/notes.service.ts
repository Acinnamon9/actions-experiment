import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { CreateNoteDto } from './dto/create-note.dto';
import type { Note } from './note.interface';

/**
 * Contains note-related application logic.
 *
 * Notes are currently stored in memory. They will disappear whenever
 * the NestJS process restarts.
 */
@Injectable()
export class NotesService {
  /**
   * Temporary in-memory collection of notes.
   */
  private readonly notes: Note[] = [];

  /**
   * Creates and stores a new note.
   *
   * @param input - Validated note data.
   * @returns The newly created note.
   */
  create(input: CreateNoteDto): Note {
    const note: Note = {
      id: randomUUID(),
      title: input.title,
      body: input.body,
      createdAt: new Date().toISOString(),
    };

    this.notes.unshift(note);

    return note;
  }

  /**
   * Returns all currently stored notes.
   *
   * A copied array is returned so external code cannot directly mutate
   * the service's internal array.
   *
   * @returns All notes, ordered newest first.
   */
  findAll(): Note[] {
    return [...this.notes];
  }

  /**
   * Finds a note by its unique identifier.
   *
   * @param id - Unique note identifier.
   * @returns The matching note.
   * @throws NotFoundException When the requested note does not exist.
   */
  findOne(id: string): Note {
    const note: Note | undefined = this.notes.find(
      (currentNote: Note) => currentNote.id === id,
    );

    if (!note) {
      throw new NotFoundException(`Note with ID "${id}" was not found.`);
    }

    return note;
  }
}
