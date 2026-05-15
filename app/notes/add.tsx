import { useNotes } from '@/hooks/use-notes';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const STATUSES = ['Pending', 'Ongoing', 'Done'] as const;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdf4f5' },
  keyboardView: { flex: 1 },
  content: { paddingHorizontal: 24, paddingVertical: 24 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#c084a0', marginBottom: 20 },
  inputLabel: { fontSize: 13, color: '#c084a0', marginBottom: 4, marginTop: 12 },
  input: {
    borderWidth: 1, borderColor: '#f0c4d4',
    paddingHorizontal: 12, paddingVertical: 10,
    borderRadius: 12, fontSize: 15,
    backgroundColor: '#fff', color: '#333',
  },
  descriptionInput: { minHeight: 80, textAlignVertical: 'top' },
  statusRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  statusBtn: {
    flex: 1, paddingVertical: 10, borderRadius: 12,
    borderWidth: 1, borderColor: '#f0c4d4',
    backgroundColor: '#fff', alignItems: 'center',
  },
  statusBtnActive: { backgroundColor: '#f4a7c3', borderColor: '#f4a7c3' },
  statusBtnText: { fontSize: 13, color: '#c084a0', fontWeight: '500' },
  statusBtnTextActive: { color: '#fff', fontWeight: '700' },
  buttonContainer: { marginTop: 24 },
  saveButton: { backgroundColor: '#f4a7c3', padding: 12, borderRadius: 12 },
  cancelButton: {
    backgroundColor: '#fff', padding: 12, borderRadius: 12,
    borderWidth: 1, borderColor: '#f0c4d4', marginTop: 8,
  },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 15, fontWeight: '600' },
  cancelButtonText: { color: '#c084a0', textAlign: 'center', fontSize: 15 },
});

export default function AddNoteScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'Pending' | 'Ongoing' | 'Done'>('Pending');
  const router = useRouter();
  const { notes, addNote } = useNotes();

  const handleSave = () => {
    try {
      if (!title.trim()) {
        throw new Error('Title is required.');
      }
      const newNote = {
        id: (notes.length + 1).toString(),
        title: title.trim(),
        description: description.trim(),
        createdAt: new Date().toISOString().split('T')[0],
        status,
      };
      addNote(newNote);
      Alert.alert('Success', 'Note saved successfully!');
      router.back();
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'Failed to save note.');
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView style={styles.keyboardView} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>✨ Add Note</Text>
          <Text style={styles.inputLabel}>Title</Text>
          <TextInput
            placeholder="Enter note title..."
            value={title}
            onChangeText={setTitle}
            style={styles.input}
            placeholderTextColor="#daa8bc"
          />
          <Text style={styles.inputLabel}>Description</Text>
          <TextInput
            placeholder="Write your thoughts here..."
            value={description}
            onChangeText={setDescription}
            style={[styles.input, styles.descriptionInput]}
            multiline
            placeholderTextColor="#daa8bc"
          />
          <Text style={styles.inputLabel}>Status</Text>
          <View style={styles.statusRow}>
            {STATUSES.map(s => (
              <TouchableOpacity
                key={s}
                style={[styles.statusBtn, status === s && styles.statusBtnActive]}
                onPress={() => setStatus(s)}
              >
                <Text style={[styles.statusBtnText, status === s && styles.statusBtnTextActive]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
              <Text style={styles.buttonText}>Save Note</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.back()} style={styles.cancelButton}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}