import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  id: string;
  title: string;
  content: string;
  onDelete: (id: string) => void;
  onPress: (id: string) => void;
};

export default function NoteItem({ id, title, content, onDelete, onPress }: Props) {

  const handleDelete = () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(id) },
      ]
    );
  };

  return (
    <TouchableOpacity onPress={() => onPress(id)}>
      <View style={styles.noteItem}>

        <Text style={styles.title}>
          {title || 'Untitled'}
        </Text>

        <Text style={styles.content} numberOfLines={2}>
          {content}
        </Text>

        <Text style={styles.deleteText} onPress={handleDelete}>
          Delete
        </Text>

      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  noteItem: {
    backgroundColor: '#1e1e1e',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 3, // slight shadow
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    color: '#aaa',
    marginTop: 5,
  },
  deleteText: {
    color: 'red',
    marginTop: 10,
    fontWeight: 'bold',
  },
});