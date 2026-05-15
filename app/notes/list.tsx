import { useNotes } from '@/hooks/use-notes';
import { useRouter } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdf4f5' },
  header: {
    paddingVertical: 16, paddingHorizontal: 24,
    borderBottomWidth: 1, borderBottomColor: '#f0c4d4',
    backgroundColor: '#fdf4f5',
  },
  headerTitle: { fontSize: 30, fontWeight: 'bold', color: '#c084a0' },
  headerSubtitle: { fontSize: 19, color: '#daa8bc', marginTop: 2 },
  listContainer: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 120 },
  noteItem: {
    paddingVertical: 12, paddingHorizontal: 14,
    marginVertical: 6, borderRadius: 12,
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#f0c4d4',
  },
  noteTitle: { fontSize: 24, fontWeight: '600', color: '#c084a0', marginBottom: 2 },
  noteStatus: { fontSize: 13, color: '#daa8bc', marginBottom: 10 },
  buttonRow: { flexDirection: 'row', gap: 8 },
  viewButton: {
    backgroundColor: '#f4a7c3', paddingVertical: 6,
    paddingHorizontal: 14, borderRadius: 12,
  },
  viewButtonText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  deleteButton: {
    backgroundColor: '#f4a7c3', paddingVertical: 6,
    paddingHorizontal: 14, borderRadius: 12,
    opacity: 0.7,
  },
  deleteButtonText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  addButton: {
    position: 'absolute', left: 16, right: 16, bottom: 100,
    backgroundColor: '#f4a7c3', padding: 12, borderRadius: 12,
  },
  addButtonText: { color: '#fff', textAlign: 'center', fontSize: 15, fontWeight: '600' },
  emptyText: { textAlign: 'center', color: '#daa8bc', marginTop: 40, fontSize: 14 },
});

export default function NotesListScreen() {
  const { notes, deleteNote } = useNotes();
  const router = useRouter();

  const handleDelete = (id: string) => {
    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteNote(id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🌸 My Notes 🌸</Text>
        <Text style={styles.headerSubtitle}>{notes.length} {notes.length === 1 ? 'note' : 'notes'}</Text>
      </View>
      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>No notes yet. Add one! 🌷</Text>}
        renderItem={({ item }) => (
          <View style={styles.noteItem}>
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text style={styles.noteStatus}>{item.status}</Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.viewButton}
                onPress={() => router.push({ pathname: '/notes/detail', params: { id: item.id } })}
              >
                <Text style={styles.viewButtonText}>View Details</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push('/notes/add')}
      >
        <Text style={styles.addButtonText}>+ Add Note 🌸</Text>
      </TouchableOpacity>
    </View>
  );
}