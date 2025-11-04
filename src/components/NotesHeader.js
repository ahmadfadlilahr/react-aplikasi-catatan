import React from 'react';
import SearchBar from './SearchBar';

function NotesHeader({ onSearch }) {
  return (
    <header className="notes-app__header">
      <h1>Aplikasi Catatan Pribadi</h1>
      <SearchBar onSearch={onSearch} />
    </header>
  );
}

export default NotesHeader;
