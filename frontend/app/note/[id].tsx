import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNotes } from '../../context/NotesContext';

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams();
  const { notes } = useNotes();

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.text}>Note not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        {note.title || 'Untitled'}
      </Text>

      <Text style={styles.content}>
        {note.content}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: '/new-note',
            params: { id: note.id },
          })
        }
      >
        <Text style={styles.buttonText}>Edit</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  content: {
    color: '#ddd',
    fontSize: 16,
    lineHeight: 22,
  },
  text: {
    color: '#fff',
  },
  button: {
    marginTop: 30,
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});