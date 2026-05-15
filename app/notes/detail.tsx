import { useNotes } from '@/hooks/use-notes';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const STATUSES = ['Pending', 'Ongoing', 'Done'] as const;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdf4f5' },
  contentContainer: { paddingHorizontal: 24, paddingVertical: 24 },
  notFoundContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  notFoundText: { fontSize: 14, color: '#daa8bc' },
  section: { marginBottom: 20 },
  label: { fontSize: 13, color: '#c084a0', marginBottom: 4 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#c084a0', marginBottom: 4 },
  detailText: { fontSize: 15, color: '#333', lineHeight: 22 },
  date: { fontSize: 13, color: '#daa8bc', marginTop: 2 },
  statusRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  statusBtn: {
    flex: 1, paddingVertical: 10, borderRadius: 12,
    borderWidth: 1, borderColor: '#f0c4d4',
    backgroundColor: '#fff', alignItems: 'center',
  },
  statusBtnActive: { backgroundColor: '#f4a7c3', borderColor: '#f4a7c3' },
  statusBtnText: { fontSize: 13, color: '#c084a0', fontWeight: '500' },
  statusBtnTextActive: { color: '#fff', fontWeight: '700' },
});

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams();
  const { getNoteById, updateNoteStatus } = useNotes();
  const note = getNoteById(typeof id === 'string' ? id : id?.[0] || '');

  if (!note) {
    return (
      <View style={[styles.container, styles.notFoundContainer]}>
        <Text style={styles.notFoundText}>Note not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={styles.section}>
          <Text style={styles.title}>{note.title}</Text>
          {note.createdAt ? <Text style={styles.date}>{note.createdAt}</Text> : null}
        </View>
        <View style={styles.section}>
          <Text style={styles.label}>Description</Text>
          <Text style={styles.detailText}>{note.description || 'No description.'}</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.label}>Status</Text>
          <View style={styles.statusRow}>
            {STATUSES.map(s => (
              <TouchableOpacity
                key={s}
                style={[styles.statusBtn, note.status === s && styles.statusBtnActive]}
                onPress={() => updateNoteStatus(note.id, s)}
              >
                <Text style={[styles.statusBtnText, note.status === s && styles.statusBtnTextActive]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}