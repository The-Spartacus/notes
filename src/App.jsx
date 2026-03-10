import React, { useState, useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const savedNotes = await invoke('get_notes');
      setNotes(savedNotes.sort((a, b) => b.updatedAt - a.updatedAt));
    } catch (error) {
      console.error('Failed to load notes', error);
    }
  };

  const activeNote = notes.find((note) => note.id === activeNoteId);

  const onAddNote = async () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      updatedAt: Date.now(),
    };

    try {
      await invoke('save_note', { note: newNote });
      setNotes([newNote, ...notes]);
      setActiveNoteId(newNote.id);
    } catch (error) {
      console.error('Failed to save note', error);
    }
  };

  const onDeleteNote = async (noteId) => {
    try {
      console.log('Deleting note:', noteId);
      await invoke('delete_note', { noteId: noteId });

      setNotes((prevNotes) => prevNotes.filter((n) => n.id !== noteId));
      if (activeNoteId === noteId) setActiveNoteId(null);
      console.log('Delete successful');
    } catch (error) {
      console.error('Failed to delete note:', error);
      alert(`Delete failed: ${error}`);
    }
  };

  const onUpdateNote = async (updatedNote) => {
    try {
      await invoke('save_note', { note: updatedNote });

      setNotes((prevNotes) => {
        const updated = prevNotes.map((note) =>
          note.id === updatedNote.id ? updatedNote : note
        );
        return [...updated].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      });

      setActiveNoteId(null);
    } catch (error) {
      console.error('Failed to update note:', error);
      alert(`Save failed: ${error}`);
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        notes={notes}
        onAddNote={onAddNote}
        onDeleteNote={onDeleteNote}
        activeNoteId={activeNoteId}
        setActiveNoteId={setActiveNoteId}
      />
      <Editor activeNote={activeNote} onUpdateNote={onUpdateNote} />
    </div>
  );
}

export default App;
