import { Stack } from 'expo-router';

export default function NotesLayout() {
  return (
    <Stack>
      <Stack.Screen name="list" options={{ title: 'Notes', presentation: 'card' }} />
      <Stack.Screen name="detail" options={{ title: 'Note Details', presentation: 'card' }} />
      <Stack.Screen name="add" options={{ title: 'Add Note', presentation: 'card' }} />
    </Stack>
  );
}
