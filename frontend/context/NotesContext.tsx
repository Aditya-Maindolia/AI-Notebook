import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

type Note = {
  id: string;
  title: string;
  content: string;
};

type NotesContextType = {
  notes: Note[];
  addNote: (title: string, content: string) => void;
  deleteNote: (id: string) => void;
  updateNote: (id: string, title: string, content: string) => void;
};

const NotesContext = createContext<NotesContextType | null>(null);

export const NotesProvider = ({ children }: any) => {
  const [notes, setNotes] = useState<Note[]>([]);

  // Load notes
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const stored = await AsyncStorage.getItem('notes');
        if (stored) {
          setNotes(JSON.parse(stored));
        }
      } catch (error) {
        console.log('Error loading notes:', error);
      }
    };
    loadNotes();
  }, []);

  const saveNotes = async (updated: Note[]) => {
    try {
      await AsyncStorage.setItem('notes', JSON.stringify(updated));
    } catch (error) {
      console.log('Error saving notes:', error);
    }
  };

  const addNote = async (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
    };

    const updated = [newNote, ...notes];
    setNotes(updated);
    await saveNotes(updated);
  };

  const deleteNote = async (id: string) => {
    const updated = notes.filter((note) => note.id !== id);
    setNotes(updated);
    await saveNotes(updated);
  };

  const updateNote = async (id: string, title: string, content: string) => {
    const updated = notes.map((note) =>
      note.id === id ? { ...note, title, content } : note
    );

    setNotes(updated);
    await saveNotes(updated);
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, deleteNote, updateNote }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) throw new Error('useNotes must be used within NotesProvider');
  return context;
};