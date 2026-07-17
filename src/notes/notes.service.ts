import { Injectable } from '@nestjs/common';
import { Note } from './note.interface';

@Injectable()
export class NotesService {
  private readonly notes: Note[] = [
    {
      id: '1',
      title: 'First Note',
      body: 'This is the first note in the Actions Experiment project.',
    },
  ];

  findAll(): Note[] {
    return this.notes;
  }
}
