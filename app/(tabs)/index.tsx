import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    paddingHorizontal: 24, backgroundColor: '#fdf4f5',
  },
  title: {
    fontSize: 35, fontWeight: 'bold', color: '#c084a0',
    marginBottom: 8, textAlign: 'center',
  },
  subtitle: {
    fontSize: 24, color: '#daa8bc',
    textAlign: 'center', marginBottom: 32, lineHeight: 22,
  },
  button: {
    backgroundColor: '#f4a7c3', paddingVertical: 12,
    paddingHorizontal: 32, borderRadius: 12,
  },
  buttonText: { fontSize: 23, fontWeight: '600', color: '#fff' },
});

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌸 Bloom Notes 🌸</Text>
      <Text style={styles.subtitle}>
        Let your thoughts bloom. Start capturing your best ideas now!
      </Text>
      <TouchableOpacity style={styles.button} onPress={() => router.push('/notes/list')}>
        <Text style={styles.buttonText}>Show My Notes</Text>
      </TouchableOpacity>
    </View>
  );
}