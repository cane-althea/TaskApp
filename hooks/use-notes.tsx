import { addNoteDB, deleteNoteDB, getNotes, initDatabase, updateNoteStatusDB } from '@/lib/database';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type Note = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  status: 'Pending' | 'Ongoing' | 'Done';
};

type NotesContextType = {
  notes: Note[];
  addNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  getNoteById: (id: string) => Note | undefined;
  updateNoteStatus: (id: string, status: Note['status']) => void;
};

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export function NotesProvider({ children }: { children: React.ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    initDatabase();
    const saved = getNotes();
    setNotes(saved as Note[]);
  }, []);

  const addNote = (note: Note) => {
    addNoteDB(note);
    setNotes(prev => [...prev, note]);
  };

  const deleteNote = (id: string) => {
    deleteNoteDB(id);
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  const getNoteById = (id: string) => {
    return notes.find(note => note.id === id);
  };

  const updateNoteStatus = (id: string, status: Note['status']) => {
    updateNoteStatusDB(id, status);
    setNotes(prev => prev.map(note => note.id === id ? { ...note, status } : note));
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, deleteNote, getNoteById, updateNoteStatus }}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) throw new Error('useNotes must be used within a NotesProvider');
  return context;
}