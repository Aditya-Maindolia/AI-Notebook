import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NoteItem from '../components/NoteItem';
import { useNotes } from '../context/NotesContext';

export default function HomeScreen() {
  const { notes, deleteNote } = useNotes();
  const [search, setSearch] = useState('');

  const handlePress = (id: string) => {
    router.push({
      pathname: '/new-note',
      params: { id },
    });
  };

  const filteredNotes = notes.filter((note) =>
  note.title.toLowerCase().includes(search.toLowerCase()) ||
  note.content.toLowerCase().includes(search.toLowerCase())
);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My Notes</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search notes..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteItem 
            id={item.id}
            title={item.title}
            content={item.content}
            onDelete={deleteNote}
            onPress={handlePress}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {search.trim()
            ? 'No results found'
            : '📝 No notes yet\nTap + to create your first note'}
          </Text>
}
      />

      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push('/new-note')}
      >
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 20,
  },
  header: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 10,
  },
  emptyText: {
    color: '#888',
    textAlign: 'center',
    marginTop: 50,
    lineHeight: 22,
  },
  button: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#4CAF50',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 30,
    color: '#fff',
  },

  searchInput: {
  backgroundColor: '#1e1e1e',
  color: '#fff',
  padding: 12,
  borderRadius: 10,
  marginBottom: 15,
},
});