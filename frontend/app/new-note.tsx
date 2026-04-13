import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNotes } from '../context/NotesContext';

export default function NewNoteScreen() {
  const { id } = useLocalSearchParams();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const { notes, addNote, updateNote } = useNotes();

  // 🔥 Load existing note if editing
  useEffect(() => {
    if (id && typeof id === 'string') {
      const note = notes.find((n) => n.id === id);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
      }
    }
  }, [id, notes]);

  // 🔥 Save handler (Create + Update)
  const handleSave = () => {
    if (title.trim() || content.trim()) {
      if (id && typeof id === 'string') {
        updateNote(id, title, content);
      } else {
        addNote(title, content);
      }
      router.back();
    }
  };

  return (
    <View style={styles.container}>

      {/* Title Input */}
      <TextInput
        style={styles.titleInput}
        placeholder="Title"
        placeholderTextColor="#888"
        value={title}
        onChangeText={setTitle}
      />

      {/* Content Input */}
      <TextInput
        style={styles.contentInput}
        placeholder="Start writing your thoughts..."
        placeholderTextColor="#888"
        value={content}
        onChangeText={setContent}
        multiline
      />

      {/* Save Button */}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>

      {/* Cancel Button */}
      <TouchableOpacity 
        style={[styles.button, styles.cancelButton]} 
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Cancel</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  titleInput: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 10,
  },
  contentInput: {
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
    padding: 15,
    borderRadius: 10,
    minHeight: 200,
    textAlignVertical: 'top',
  },
  button: {
    marginTop: 15,
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#444',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});