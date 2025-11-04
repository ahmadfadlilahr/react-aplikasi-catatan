import React from 'react';
import NoteInput from './NoteInput';
import NotesList from './NotesList';

function NotesBody({ activeNotes, archivedNotes, onAddNote, onDelete, onArchive }) {
  return (
    <div className="notes-app__body">
      <NoteInput onAddNote={onAddNote} />
      <h2>Catatan Aktif</h2>
      <NotesList
        notes={activeNotes}
        onDelete={onDelete}
        onArchive={onArchive}
      />
      <h2>Arsip</h2>
      <NotesList
        notes={archivedNotes}
        onDelete={onDelete}
        onArchive={onArchive}
      />
    </div>
  );
}

export default NotesBody;
